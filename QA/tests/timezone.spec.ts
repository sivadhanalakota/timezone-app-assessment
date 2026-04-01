import { test, expect } from "@playwright/test";

test.describe("TimeZone App Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("http://localhost:3000");
  });

  test("should be able to add a new timezone", async ({ page }) => {
    await page.getByRole("button", { name: "Add timezone" }).click();

    await page.fill('input[name="label"]', "Test LA");
    await page.selectOption("#timezone", "America/Los_Angeles");

    await page.getByRole("button", { name: /add/i }).click();

    await expect(page.getByText("Test LA")).toBeVisible();
  });

  test("should delete a timezone row", async ({ page }) => {
    const row = page.locator("tbody tr").filter({
      hasText: "Chicago",
    });

    await row.getByRole("button", { name: /delete/i }).click();

    await expect(row).toHaveCount(0);
  });

  test("should not allow deleting You row", async ({ page }) => {
    const youRow = page.locator("tbody tr").filter({
      hasText: "Local",
    });

    const deleteBtn = youRow.getByRole("button", { name: /delete/i });

    // Expected: delete button should be disabled for "You" row
    await expect(deleteBtn).toBeDisabled();
  });

  test("should be sorted by time ascending", async ({ page }) => {
    const rows = page.locator("tbody tr");
    const count = await rows.count();

    const times: string[] = [];

    for (let i = 0; i < count; i++) {
      const time = await rows.nth(i).locator("td").nth(2).textContent();
      times.push((time || "").trim());
    }

    const sorted = [...times].sort();

    expect(times).toEqual(sorted);
  });

  test("should show local timezone row marked as You on load", async ({
    page,
  }) => {
    const youRow = page.locator("tbody tr").filter({
      hasText: "Local",
    });

    await expect(youRow).toBeVisible();
    await expect(youRow.getByText("(You)")).toBeVisible();
  });
});
