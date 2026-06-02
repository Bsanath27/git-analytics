import { expect, test } from "@playwright/test";

test("loads dashboard and key sections", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /MuonTickets/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Architecture Explorer/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Agent Flow/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Metrics/i })).toBeVisible();
});

test("navbar navigation works", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Metrics" })).toBeVisible();
  await page.getByRole("button", { name: "Metrics" }).click();
  await expect(page.getByRole("heading", { name: /Metrics/i })).toBeVisible();
});

test("agent flow controls are visible", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Agent Flow" }).click();
  await expect(page.getByRole("button", { name: /Play|Pause/ })).toBeVisible();
  await expect(page.getByRole("button", { name: "Next →" })).toBeVisible();
});
