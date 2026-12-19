import { expect, test } from "@playwright/test";

test("Work no muestra ARQIVEN ni un panel de IA", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("aside.ow-ai")).toHaveCount(0);
  await expect(page.locator('[aria-label="ARQIVEN"]')).toHaveCount(0);
  await expect(page.locator("body")).not.toContainText("ARQIVEN");
  await expect(page.getByRole("button", { name: "ARQIVEN" })).toHaveCount(0);

  const opened = page.waitForEvent("popup");
  await page.getByRole("button", { name: "Nuevo documento", exact: true }).click();
  const doc = await opened;
  await expect(doc.locator(".ProseMirror")).toBeVisible({ timeout: 30_000 });
  await expect(doc.locator(".ow-doc-ai, .ow-doc-ai-narrow, .ow-doc-aipanel")).toHaveCount(0);
  await expect(doc.locator("body")).not.toContainText("ARQIVEN");
});
