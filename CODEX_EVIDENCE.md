# ShopLedger Codex Evidence Pack

ShopLedger is a point-of-sale app for small shops that handle retail and wholesale billing, inventory, and customer credit through a Khata ledger. A central engineering requirement is that the printable invoice agrees with the saved checkout totals when items have different GST rates and a coupon applies.

## Lifecycle stages, Codex capabilities, and models

| Stage | Codex capability used | Model and reasoning effort | Outcome and evidence |
| --- | --- | --- | --- |
| Problem and design | Codex contribution pending confirmation from the original session. | Pending confirmation. | The design brings billing, stock, and customer credit into one browser interface. [Architecture diagram](docs/architecture.svg) |
| Implementation | Codex contribution pending confirmation from the original session. | Pending confirmation. | Express routes connect checkout to shared pricing, tax, inventory, ledger, and invoice modules. [Order routes](routes/orders.js) · [Pricing](lib/pricing.js) · [Invoice generation](lib/invoice.js) |
| Verification | Repository inspection and terminal test execution. | Exact model and reasoning effort unverified. | Codex ran `node --test`. All five tests passed, covering mixed GST rates, SAVE10, the ₹150 coupon cap, and agreement between checkout and invoice totals. [Invoice tests](test/invoice.test.js) |
| Delivery | Terminal and Git operations, including staging, committing, pushing, and checking the remote branch. | Exact model and reasoning effort unverified. | Codex verified that GitHub’s `main` pointed to the published project commit. [Published project commit](https://github.com/rupesh2803/Codex/commit/847c30e89c159a26cf45cdd4e6c6f6286e6ac99f) |

To complete the pending entries, include the task you gave Codex, the capability you used, the model and reasoning effort you selected, and why that choice fit the task. Link a prompt excerpt, code diff, or test result that shows what changed.

## Reproduce the verification

From the `ShopLedger-main` directory, run:

```powershell
npm ci
node --test
npm start
```

Open `http://localhost:8888` after the server starts. The verified result for this pack was five passing tests from `node --test`.
