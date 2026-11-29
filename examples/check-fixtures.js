import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { calculateSplit, invoiceStatus } from "../src/domain.js";

const premium = JSON.parse(await readFile(new URL("./quality-premium.json",import.meta.url),"utf8"));
assert.equal(premium.synthetic,true);
const split = calculateSplit(premium.total,premium.producers,premium.premium_percent);
assert.deepEqual(split.map(({base,premium,total})=>({base,premium,total})),premium.expected);
const partial = JSON.parse(await readFile(new URL("./partial-receipt.json",import.meta.url),"utf8"));
assert.equal(partial.synthetic,true);
assert.deepEqual(invoiceStatus(partial),partial.expected);
console.log("Synthetic quality-premium and partial-receipt fixtures match the public modules.");
