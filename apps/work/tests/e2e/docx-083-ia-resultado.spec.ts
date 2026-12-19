import { expect, test } from "@playwright/test";

test("el documento de Work no abre un panel de IA", async ({ page }) => {
  await page.goto("/");
  const opened = page.waitForEvent("popup");
  await page.getByRole("button", { name: "Nuevo documento", exact: true }).click();
  const doc = await opened;
  await expect(doc.locator(".ProseMirror")).toBeVisible({ timeout: 30_000 });
  await expect(doc.locator("aside.ow-ai, .ow-doc-aipanel, [data-ai-prepare]")).toHaveCount(0);
  await expect(doc.getByRole("button", { name: /Preparar ARQIVEN|ARQIVEN/ })).toHaveCount(0);
});
