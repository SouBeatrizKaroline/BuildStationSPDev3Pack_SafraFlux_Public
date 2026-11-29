import test from "node:test";
import assert from "node:assert/strict";
import { allocate, calculateSplit, units, csv } from "../src/domain.js";

test("zero-weight participants receive no residual units", () => {
  assert.deepEqual(allocate(1n,[0n,1n,1n]),[0n,1n,0n]);
  assert.deepEqual(allocate(0n,[0n,0n]),[0n,0n]);
});
test("fractional quantities and maximum premium preserve exact totals", () => {
  const producers=[{kg:"0.001",points:"1"},{kg:"0.002",points:"2"}];
  const rows=calculateSplit("0.000005",producers,"100");
  assert.deepEqual(rows.map(p=>p.base),["0","0"]);
  assert.deepEqual(rows.map(p=>p.total),["0.000001","0.000004"]);
  assert.equal(rows.reduce((s,p)=>s+units(p.total),0n),5n);
});
test("varying positive weights and premium pools conserve every unit", () => {
  for(const premium of ["0","0.01","12.34","99.99","100"]){
    for(const amount of ["0.000001","1.000001","1234.567891"]){
      const rows=calculateSplit(amount,[{kg:"0.125",points:"0"},{kg:"1.001",points:"25.5"},{kg:"17.999",points:"100"}],premium);
      assert.equal(rows.reduce((s,p)=>s+units(p.total),0n),units(amount));
      for(const p of rows) assert.ok(units(p.total)>=0n);
    }
  }
});
test("producer-count and precision boundaries are enforced", () => {
  assert.throws(()=>calculateSplit("1",[]));
  assert.throws(()=>calculateSplit("1",Array.from({length:101},()=>({kg:"1",points:"0"}))));
  const rows=calculateSplit("1",Array.from({length:100},()=>({kg:"1",points:"0"})));
  assert.equal(rows.length,100);
  assert.equal(rows.reduce((s,p)=>s+units(p.total),0n),units("1"));
  assert.throws(()=>calculateSplit("1",[{kg:"0.0001",points:"0"}]));
  assert.throws(()=>calculateSplit("1",[{kg:"1",points:"1.001"}]));
  assert.throws(()=>calculateSplit("1",[{kg:"1",points:"1"}],"1.001"));
});
test("CSV handles nulls, newlines, quotes and formula-like prefixes", () => {
  const text=csv([[null,'line one\nline two','"quoted"'],["+1","-1","\t=1"]]);
  assert.ok(text.startsWith("\uFEFF"));
  assert.ok(text.includes('"line one\nline two"'));
  assert.ok(text.includes('""quoted""'));
  for(const cell of ["'+1","'-1","'\t=1"])assert.ok(text.includes(cell));
});
