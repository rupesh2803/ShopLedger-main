'use strict';

var test = require('node:test');
var assert = require('node:assert/strict');
var invoice = require('../lib/invoice');
var pricing = require('../lib/pricing');

var orders = [
  { name: '#1001 mixed 5% and 12%, no coupon', coupon: '', items: [
    { name: 'Rice', price: 100, qty: 2, hsn: '1006', gstRate: 5 },
    { name: 'Ghee', price: 200, qty: 1, hsn: '0405', gstRate: 12 }
  ], expected: { subtotal: 400, discount: 0, tax: 34, cgst: 17, sgst: 17, total: 434, gst: [5, 12] } },
  { name: '#1002 SAVE10', coupon: 'SAVE10', items: [
    { name: 'Rice', price: 640, qty: 1, hsn: '1006', gstRate: 5 },
    { name: 'Sunflower Oil', price: 190, qty: 2, hsn: '1512', gstRate: 5 }
  ], expected: { subtotal: 1020, discount: 102, tax: 45.9, cgst: 22.95, sgst: 22.95, total: 963.9, gst: [5, 5] } },
  { name: '#1004 SAVE10 with ₹150 cap', coupon: 'SAVE10', items: [
    { name: 'Groundnut Oil', price: 1120, qty: 2, hsn: '1508', gstRate: 5 }
  ], expected: { subtotal: 2240, discount: 150, tax: 104.5, cgst: 52.25, sgst: 52.25, total: 2194.5, gst: [5] } },
  { name: '#1008 all 18%, no coupon', coupon: '', items: [
    { name: 'Tea', price: 300, qty: 2, hsn: '0902', gstRate: 18 },
    { name: 'Coffee', price: 400, qty: 1, hsn: '0901', gstRate: 18 }
  ], expected: { subtotal: 1000, discount: 0, tax: 180, cgst: 90, sgst: 90, total: 1180, gst: [18, 18] } }
];

orders.forEach(function (order, index) {
  var title = index === 1 || index === 2 ? 'FIXED BEHAVIOUR: invoice figures for ' : 'CURRENT BEHAVIOUR: invoice figures for ';
  test(title + order.name, function () {
    var actual = invoice.computeInvoiceFigures(order);
    var checkout = pricing.computeTotals(order.items, order.coupon);
    assert.deepEqual({
      subtotal: actual.subtotal,
      discount: actual.discount,
      tax: actual.tax,
      cgst: actual.cgst,
      sgst: actual.sgst,
      total: actual.total,
      gst: actual.rows.map(function (row) { return row.gstPercent; })
    }, order.expected);
    assert.deepEqual({
      subtotal: checkout.subtotal,
      discount: checkout.discount,
      tax: checkout.tax,
      cgst: checkout.cgst,
      sgst: checkout.sgst,
      total: checkout.total,
      gst: checkout.lines.map(function (line) { return line.gstPercent; })
    }, order.expected);
  });
});

test('invoice matches checkout totals with HSN rates and capped coupon', function () {
  var order = orders[2];
  var actual = invoice.computeInvoiceFigures(order);
  var checkout = pricing.computeTotals(order.items, order.coupon);
  assert.deepEqual({
    subtotal: actual.subtotal,
    discount: actual.discount,
    tax: actual.tax,
    cgst: actual.cgst,
    sgst: actual.sgst,
    total: actual.total
  }, {
    subtotal: checkout.subtotal,
    discount: checkout.discount,
    tax: checkout.tax,
    cgst: checkout.cgst,
    sgst: checkout.sgst,
    total: checkout.total
  });
  assert.deepEqual(actual.rows.map(function (row) { return row.lineTax; }), checkout.lines.map(function (line) { return line.tax; }));
});
