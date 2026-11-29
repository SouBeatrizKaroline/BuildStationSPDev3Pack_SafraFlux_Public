import test from "node:test";
import assert from "node:assert/strict";
import { units, decimal, allocate, calculateSplit, invoiceStatus, csv } from "../src/domain.js";
import { initialDemoState, demoAction, demoSplit } from "../src/demo-state.js";

test("six-decimal money stays exact beyond Number precision", () => {
  const raw = "9007199254740993.000001";
  assert.equal(decimal(units(raw)), raw);
  assert.equal(units("1234,000001"), 1234000001n);
  for (const bad of ["-1", "1e3", "0.0000001", "NaN", ""])
    assert.throws(() => units(bad));
});
test("allocation conserves every smallest unit and resolves ties by input order", () => {
  assert.deepEqual(allocate(2n, [1n, 1n, 1n]), [1n, 1n, 0n]);
  for (let amount = 0n; amount < 100n; amount++)
    assert.equal(allocate(amount, [51n, 17n, 31n]).reduce((a,b)=>a+b,0n), amount);
  assert.throws(() => allocate(1n, [0n, 0n]));
  assert.throws(() => allocate(-1n, [1n]));
});
test("1000 USDC quantity-only example returns 600 and 400", () => {
  const rows = calculateSplit("1000", [{kg:"60",points:"0"},{kg:"40",points:"0"}]);
  assert.deepEqual(rows.map(p=>p.total), ["600","400"]);
});
test("quality premium has a separate pool weighted by kg times points", () => {
  const rows = calculateSplit("1000", [{kg:"600",points:"80"},{kg:"400",points:"90"}], "10");
  assert.deepEqual(rows.map(p=>p.base), ["540","360"]);
  assert.deepEqual(rows.map(p=>p.premium), ["57.142857","42.857143"]);
  assert.equal(rows.reduce((s,p)=>s+units(p.total),0n),units("1000"));
});
test("invalid and undefined quality allocations fail", () => {
  for (const args of [
    ["0",[{kg:"1",points:"0"}],"0"],
    ["1",[{kg:"0",points:"1"}],"0"],
    ["1",[{kg:"1",points:"101"}],"0"],
    ["1",[{kg:"1",points:"1"}],"101"],
    ["1",[{kg:"1",points:"0"}],"1"],
  ]) assert.throws(()=>calculateSplit(...args));
});
test("invoice arithmetic distinguishes partial, full and excess amounts", () => {
  assert.equal(invoiceStatus({amount:"10",receipts:[]}).status,"Pendente");
  assert.equal(invoiceStatus({amount:"10",receipts:[{amount:"3000000"}]}).outstanding,"7");
  assert.equal(invoiceStatus({amount:"10",receipts:[{amount:"10000000"}]}).status,"Recebido");
  assert.equal(invoiceStatus({amount:"10",receipts:[{amount:"11000000"}]}).excess,"1");
});
test("CSV quotes separators and neutralizes formula prefixes", () => {
  const result=csv([['A;B','"quoted"','=1+1','  @SUM(A1)','normal']]);
  assert.ok(result.includes('"A;B"'));
  assert.ok(result.includes('""quoted""'));
  assert.ok(result.includes("'=1+1"));
  assert.ok(result.includes("'  @SUM"));
});
test("demo actions clone state and reject overpayment and duplicate producer codes", () => {
  const state=initialDemoState();
  const next=demoAction(state,"invoice.simulate",{id:"i2",amount:"200"});
  assert.equal(state.invoices[1].received,"600");
  assert.equal(next.invoices[1].received,"800");
  assert.throws(()=>demoAction(state,"invoice.simulate",{id:"i2",amount:"1201"}));
  assert.throws(()=>demoAction(state,"producer.add",{code:"DEMO-A",name:"Duplicate"}));
});
test("synthetic ZEC allocation uses eight decimal places without a quality premium", () => {
  const rows=demoSplit("0.00000003",[{kg:"1"},{kg:"2"}],"0","ZEC");
  assert.deepEqual(rows.map(p=>p.total),["0.00000001","0.00000002"]);
  assert.throws(()=>demoSplit("1",[{kg:"1"}],"1","ZEC"));
});
