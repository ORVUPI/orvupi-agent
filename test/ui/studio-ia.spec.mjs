import { expect, test } from "@playwright/test";

test("Studio no muestra el chat de IA y #/ia abre el inicio", async ({ page }) => {
  await page.goto("/studio/#/ia");
  await expect(page.locator(".canva-home")).toBeVisible();
  await expect(page.locator(".orvupi-ia")).toHaveCount(0);
  await expect(page.locator('.canva-nav [data-go="ia"]')).toHaveCount(0);
  await expect(page.locator(".canva-nav")).not.toContainText("Ayuda");
  await expect(page.locator("body")).not.toContainText("ORVUPI IA");
  await expect(page.locator("#studio-root")).not.toContainText("ARQIVEN");
  await expect(page.locator(".canva-hero h1")).toBeVisible();
});
