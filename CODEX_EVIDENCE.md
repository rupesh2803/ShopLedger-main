# ShopLedger Codex Evidence Pack

ShopLedger is a point-of-sale app for small shops that handle retail and wholesale billing, inventory, and customer credit through a Khata ledger. A central engineering requirement is that the printable invoice agrees with the saved checkout totals when items have different GST rates and a coupon applies.

## Project stages and evidence

| Stage | Work and evidence |
| --- | --- |
| Problem and design | The project brings billing, stock, and customer credit into one browser interface. The architecture diagram shows how the browser, Express API, business logic, and JSON store fit together. [Architecture diagram](docs/architecture.svg) |
| Implementation | Express routes connect the checkout and reporting flows to shared pricing, tax, inventory, ledger, and invoice modules. [Order routes](routes/orders.js) · [Pricing](lib/pricing.js) · [Invoice generation](lib/invoice.js) |
| Verification | Codex ran the existing invoice tests with `node --test`. All five passed, including mixed GST rates, SAVE10, the ₹150 coupon cap, and agreement between checkout and invoice totals. [Invoice tests](test/invoice.test.js) |
| Delivery | Codex staged the project files, pushed them to `main`, and verified that the remote branch pointed to the same commit. [Published project commit](https://github.com/rupesh2803/Codex/commit/847c30e89c159a26cf45cdd4e6c6f6286e6ac99f) |

## Codex use and model settings

| Task | Codex capability used | Model and reasoning effort |
| --- | --- | --- |
| Project verification | Inspected the checkout and ran the existing Node.js tests through the terminal. | Codex. Exact model and effort were not recorded in the available chat. |
| GitHub delivery | Inspected the repository and branch, staged the files in a clone of the destination, pushed the commit, and checked the remote branch. | Codex. Exact model and effort were not recorded in the available chat. |

**Submission evidence to add.** Record the exact model and reasoning effort where you can verify them from the original Codex sessions. For planning and implementation, add one real example per stage with the task, model and effort, why those settings fit, and a prompt excerpt, commit, or test result showing the outcome. The architecture and source links above show the project work. The original sessions are needed to attribute those stages to Codex.

## Reproduce the verification

From the `ShopLedger-main` directory, run:

```powershell
npm ci
node --test
npm start
```

Open `http://localhost:8888` after the server starts. The verified result for this pack was five passing tests from `node --test`.
