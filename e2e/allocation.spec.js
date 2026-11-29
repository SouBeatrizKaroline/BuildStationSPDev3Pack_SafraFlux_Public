import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

test("default allocation shows 600 and 400",async({page})=>{
  await page.goto("/");
  const rows=page.locator("#result tbody tr");
  await expect(rows).toHaveCount(2);
  await expect(rows.nth(0).locator("td").last()).toHaveText("600");
  await expect(rows.nth(1).locator("td").last()).toHaveText("400");
});
test("quality premium changes both shares while preserving the total",async({page})=>{
  await page.goto("/");
  await page.locator("#premium").fill("10");
  await page.getByRole("button",{name:"Calculate allocation",exact:true}).click();
  const rows=page.locator("#result tbody tr");
  await expect(rows.nth(0).locator("td").last()).toHaveText("597.142857");
  await expect(rows.nth(1).locator("td").last()).toHaveText("402.857143");
});
test("invalid input clears stale results and hides CSV export",async({page})=>{
  await page.goto("/");
  await expect(page.locator("#result tbody tr")).toHaveCount(2);
  await page.locator("#amount").fill("-1");
  await page.getByRole("button",{name:"Calculate allocation",exact:true}).click();
  await expect(page.locator("#error")).not.toHaveText("");
  await expect(page.locator("#result tbody tr")).toHaveCount(0);
  await expect(page.locator("#download")).toBeHidden();
});
test("CSV download contains the displayed fictional allocation",async({page})=>{
  await page.goto("/");
  await expect(page.locator("#download")).toBeVisible();
  const downloadPromise=page.waitForEvent("download");
  await page.locator("#download").click();
  const download=await downloadPromise;
  expect(download.suggestedFilename()).toBe("safraflux-fictional-allocation.csv");
  const content=await readFile(await download.path(),"utf8");
  expect(content).toContain('"Producer A";"600";"0";"600"');
  expect(content).toContain('"Producer B";"400";"0";"400"');
});
