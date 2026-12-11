import { test, expect } from "@playwright/test";

test.describe("Practice Software Testing - Toolshop Suite", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://practicesoftwaretesting.com/");
  });

  test("1. Verify homepage title and product catalog loads", async ({
    page,
  }) => {
    await expect(page).toHaveTitle(/Practice Software Testing/);

    // Verify at least one product card is visible on the storefront
    const productCards = page.locator("a.card");
    await expect(productCards.first()).toBeVisible();
  });

  test("2. Search for a specific tool and verify filtered results", async ({
    page,
  }) => {
    const searchInput = page.locator('[data-test="search-query"]');
    const searchButton = page.locator('[data-test="search-submit"]');

    await searchInput.fill("Pliers");
    await searchButton.click();

    // Verify the search heading and matching product appear
    await expect(page.locator('[data-test="search-caption"]')).toContainText(
      "Pliers",
    );
    await expect(page.locator("a.card").first()).toContainText(/Pliers/i);
  });

  test("3. Open a product detail page and add item to cart", async ({
    page,
  }) => {
    // Click the first product in the catalog
    await page.locator("a.card").first().click();

    // Click "Add to cart" and verify the cart badge updates to 1
    const addToCartBtn = page.locator('[data-test="add-to-cart"]');
    await expect(addToCartBtn).toBeEnabled();
    await addToCartBtn.click();

    const cartQuantity = page.locator('[data-test="cart-quantity"]');
    await expect(cartQuantity).toHaveText("1");
  });
});
