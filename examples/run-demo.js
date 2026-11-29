import { calculateSplit, csv } from "../src/domain.js";
import { initialDemoState, demoAction } from "../src/demo-state.js";

const rows = calculateSplit("1000", [
  { name: "Producer A", kg: "60", points: "0" },
  { name: "Producer B", kg: "40", points: "0" },
], "0");
console.table(rows);
console.log(csv([["Producer", "Base", "Premium", "Total"], ...rows.map(p => [p.name, p.base, p.premium, p.total])]));
const before = initialDemoState();
const after = demoAction(before, "invoice.simulate", { id: "i2", amount: "200" });
console.log("Fictional receipt:", before.invoices[1].received, "->", after.invoices[1].received);
console.log("No wallet, network request or real transfer is involved.");
