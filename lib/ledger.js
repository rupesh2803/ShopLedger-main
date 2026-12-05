var dates = require('./dates');

function round2(n) {
  return Math.round((Number(n) + 1e-9) * 100) / 100;
}

function amountOrZero(value) {
  var amount = Number(value || 0);
  return isFinite(amount) ? amount : 0;
}

function getBalance(c) {
  return round2(amountOrZero(c.openingBalance) + amountOrZero(c.totalBilled) - amountOrZero(c.totalSettled));
}

function findCustomer(db, id) {
  if (!id || !db.customers) return null;
  for (var i = 0; i < db.customers.length; i++) {
    if (db.customers[i].id == id) return db.customers[i];
  }
  return null;
}

exports.findCustomer = findCustomer;

exports.listCustomers = function (db) {
  return (db.customers || []).map(function (c) {
    return {
      id: c.id,
      name: c.name,
      phone: c.phone,
      type: c.type || 'Retail',
      gstin: c.gstin || '',
      creditLimit: amountOrZero(c.creditLimit) || 5000,
      openingBalance: amountOrZero(c.openingBalance),
      totalBilled: amountOrZero(c.totalBilled),
      totalSettled: amountOrZero(c.totalSettled),
      balance: getBalance(c)
    };
  });
};

// Called when an order is placed with paymentMode === 'khata'
exports.chargeOrderToKhata = function (db, customerId, orderTotal) {
  var c = findCustomer(db, customerId);
  if (!c) return { ok: false, error: 'Customer account not found for Khata billing' };

  var currentBalance = getBalance(c);
  var orderAmount = amountOrZero(orderTotal);
  var projected = round2(currentBalance + orderAmount);

  if (c.creditLimit && projected > c.creditLimit) {
    return {
      ok: false,
      error: 'Khata credit limit exceeded for ' + c.name + ' (Limit: ₹' + c.creditLimit + ', Projected: ₹' + projected.toFixed(2) + ')'
    };
  }

  c.totalBilled = round2(amountOrZero(c.totalBilled) + orderAmount);
  c.balance = getBalance(c);
  return { ok: true, customer: c };
};

exports.reverseOrderDebit = function (db, customerId, orderTotal) {
  var c = findCustomer(db, customerId);
  if (!c) return;
  c.totalBilled = Math.max(0, round2(amountOrZero(c.totalBilled) - amountOrZero(orderTotal)));
  c.balance = getBalance(c);
};

// Records a customer payment settling their outstanding Khata balance
exports.recordSettlement = function (db, customerId, amount, mode, note) {
  var c = findCustomer(db, customerId);
  if (!c) return { ok: false, error: 'Customer not found' };

  var settlementAmount = Number(amount);
  if (!isFinite(settlementAmount) || settlementAmount <= 0) {
    return { ok: false, error: 'Settlement amount must be greater than zero' };
  }
  settlementAmount = round2(settlementAmount);
  if (settlementAmount <= 0) {
    return { ok: false, error: 'Settlement amount must be greater than zero' };
  }

  // Update customer ledger totals
  c.totalSettled = round2(amountOrZero(c.totalSettled) + settlementAmount);
  c.balance = getBalance(c);

  var entry = {
    id: db.nextSettlementId++,
    customerId: c.id,
    customerName: c.name,
    date: dates.today(),
    amount: settlementAmount,
    mode: mode || 'upi',
    note: note || 'Khata settlement'
  };

  if (!db.settlements) db.settlements = [];
  db.settlements.unshift(entry);

  return {
    ok: true,
    settlement: entry,
    customer: c
  };
};
