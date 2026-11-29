import test from "node:test";
import assert from "node:assert/strict";
import { normalizePhone, formatPhone } from "../src/phone.js";
import { workspaceIcon } from "../src/ui/workspace-icons.js";

test("phone formatting normalizes a reserved fictional international example",()=>{
  assert.equal(normalizePhone("+1 (202) 555-0100"),"+12025550100");
  assert.throws(()=>normalizePhone("12025550100"));
  assert.throws(()=>normalizePhone("<script>"));
});
test("Brazilian formatting uses explicit country and preserves supplied digits",()=>{
  assert.equal(normalizePhone("(00) 00000-0000","br"),"+5500000000000");
  assert.equal(formatPhone("+5500000000000"),"+55 (00) 00000-0000");
  assert.throws(()=>normalizePhone("123","br"));
  assert.throws(()=>normalizePhone("+1 202 555 0100","br"));
});
test("icons select only fixed markup and fall back for arbitrary input",()=>{
  const fallback=workspaceIcon("overview");
  assert.equal(workspaceIcon('<script>alert(1)</script>'),fallback);
  assert.match(workspaceIcon("lots"),/aria-hidden="true"/);
  assert.ok(!workspaceIcon("lots").includes("<script"));
  assert.ok(!workspaceIcon("lots").includes("http"));
});
