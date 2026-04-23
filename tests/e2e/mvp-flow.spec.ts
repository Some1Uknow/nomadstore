import path from "node:path";
import { expect, test } from "@playwright/test";

test("buyer can purchase a demo product and download it", async ({ page }) => {
  await page.goto("/aussie-template-club/melbourne-creator-kit");

  await expect(page.getByRole("heading", { name: "Melbourne Creator Kit" })).toBeVisible();
  await page.getByLabel("Receipt email").fill("buyer@example.com");
  await page.getByRole("button", { name: "Create checkout" }).click();

  await expect(page.getByText("PENDING")).toBeVisible();
  await page.getByRole("button", { name: "Simulate paid order" }).click();
  await expect(page.getByText("Payment confirmed.")).toBeVisible();

  await page.getByRole("link", { name: "Open receipt" }).click();
  await expect(page.getByRole("heading", { name: "Receipt" })).toBeVisible();

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download file" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("melbourne-creator-kit.txt");
});

test("creator can publish a new product", async ({ page }) => {
  const stamp = Date.now();
  const title = `Perth Launch Notes ${stamp}`;
  const slug = `perth-launch-notes-${stamp}`;

  await page.goto("/dashboard/products/new");
  await page.getByLabel("Title").fill(title);
  await page.getByLabel("URL slug").fill(slug);
  await page
    .getByLabel("Description")
    .fill("A field-tested launch notes pack for independent creators using AUDD checkout.");
  await page.getByLabel("Price AUD").fill("15");
  await page
    .locator('input[type="file"]')
    .setInputFiles(path.join(process.cwd(), "tests/fixtures/download.txt"));

  await page.getByRole("button", { name: "Publish product" }).click();
  await expect(page.getByRole("heading", { name: title })).toBeVisible();
  await expect(page.getByRole("button", { name: "Create checkout" })).toBeVisible();
});
