// Author: Wanissha Yeekaday
// Module: Checkout
// Date: 17/06/2026
// Total: 3
import { test, expect } from "@playwright/test";
import data from "../../tests-data/checkout/happy-data.json"

let id = 1

test.beforeEach(async ({ page }) => {
    await page.goto(data.url.home);
})
test(`TC_CHK_${String(id++).padStart(3, '0')} Checkout successfully`, async ({ page }) => {
  await expect(page.url()).toBe(data.url.home)
  await page.getByText(`${data.products.product1}`).click();
  await page.getByRole("button", { name: "Add to cart" }).click();
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(page.getByRole("alert")).toHaveText(
    `${data.expected.addToCartMessage}`,
  );

  await page.locator('a[data-test="nav-cart"]').click();
  await page.locator('[data-test="proceed-1"]').click();

  await page.locator('[data-test="email"]').fill(`${data.login.email}`);
  await page.locator('[data-test="password"]').fill(`${data.login.password}`);
  await page.locator('[data-test="login-submit"]').click();

  await page.locator('[data-test="proceed-2"]').click();

  await page.getByLabel("Country").selectOption({ label: `${data.shippingAddress.country.label}` });
  await page.getByLabel("Postal code").fill(`${data.shippingAddress.postalCode}`);
  await page.getByLabel("House number").fill(`${data.shippingAddress.houseNumber}`);

  await page.waitForResponse((response) =>
    response.url().includes("postcode-lookup"),
  );

  await page.getByLabel("Country").selectOption({ label: `${data.shippingAddress.country.label}` });
  await page.getByLabel("Postal code").fill(`${data.shippingAddress.postalCode}`);
  await page.getByLabel("House number").fill(`${data.shippingAddress.houseNumber}`);

  await expect(page.getByLabel("Country")).toHaveValue(`${data.shippingAddress.country.value}`);
  await expect(page.getByLabel("Postal code")).toHaveValue(`${data.shippingAddress.postalCode}`);
  await expect(page.getByLabel("House number")).toHaveValue(`${data.shippingAddress.houseNumber}`);

  await page.getByLabel("Street").fill(`${data.shippingAddress.street}`);
  await expect(page.getByLabel("Street")).toHaveValue(`${data.shippingAddress.street}`);

  await page.getByLabel("City").fill(`${data.shippingAddress.city}`);
  await expect(page.getByLabel("City")).toHaveValue(`${data.shippingAddress.city}`);

  await page.getByLabel("State").fill(`${data.shippingAddress.state}`);
  await expect(page.getByLabel("State")).toHaveValue(`${data.shippingAddress.state}`);

  await page.locator('[data-test="proceed-3"]').click();

  await page.getByLabel("Payment").selectOption({ label: `${data.payment.method.label}` });
  await expect(page.getByLabel("Payment")).toHaveValue(`${data.payment.method.value}`);

  await page
    .locator('[data-test="credit_card_number"]')
    .fill(`${data.payment.cardNumber}`);
  await expect(page.locator('[data-test="credit_card_number"]')).toHaveValue(
    `${data.payment.cardNumber}`,
  );

  await page.locator('[data-test="expiration_date"]').fill(`${data.payment.expirationDate}`);
  await expect(page.locator('[data-test="expiration_date"]')).toHaveValue(
    `${data.payment.expirationDate}`,
  );

  await page.locator('[data-test="cvv"]').fill(`${data.payment.cvv}`);
  await expect(page.locator('[data-test="cvv"]')).toHaveValue(`${data.payment.cvv}`);

  await page.locator('[data-test="card_holder_name"]').fill(`${data.payment.cardHolderName}`);
  await expect(page.locator('[data-test="card_holder_name"]')).toHaveValue(
    `${data.payment.cardHolderName}`,
  );

  await page.locator('[data-test="finish"]').click();
  await expect(page.locator('[data-test="payment-success-message"]')).toHaveText(`${data.expected.paymentSuccessMessage}`);
});


let postalCases = data.postalCases

for (let postal of postalCases) {
test(`TC_CHK_${String(id++).padStart(3, '0')} Checkout successfully with ${postal.title}`, async ({page}) => {
  await expect(page.url()).toBe(data.url.home)
  await page.getByText(data.products.product1).click();
  await page.getByRole("button", { name: "Add to cart" }).click();
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(page.getByRole("alert")).toHaveText(
    `${data.expected.addToCartMessage}`,
  );

  await page.locator('a[data-test="nav-cart"]').click();
  await page.locator('[data-test="proceed-1"]').click();

  await page.locator('[data-test="email"]').fill(`${data.login.email}`);
  await page.locator('[data-test="password"]').fill(`${data.login.password}`);
  await page.locator('[data-test="login-submit"]').click();

  await page.locator('[data-test="proceed-2"]').click();

  await page.getByLabel("Country").selectOption({ label: `${data.shippingAddress.country.label}` });
   

  await page.getByLabel("Postal code").fill(postal.postalCode);
  await expect(page.getByLabel("Postal code")).toHaveValue(postal.postalCode);
    
  await page.getByLabel("House number").fill(`${data.shippingAddress.houseNumber}`);

  await page.waitForResponse((response) =>
    response.url().includes("postcode-lookup"),
  );

  await page.getByLabel("Country").selectOption({ label: `${data.shippingAddress.country.label}` });
  await page.getByLabel("Postal code").fill(`${data.shippingAddress.postalCode}`);
  await page.getByLabel("House number").fill(`${data.shippingAddress.houseNumber}`);

  await expect(page.getByLabel("Country")).toHaveValue(`${data.shippingAddress.country.value}`);
  await expect(page.getByLabel("Postal code")).toHaveValue(`${data.shippingAddress.postalCode}`);
  await expect(page.getByLabel("House number")).toHaveValue(`${data.shippingAddress.houseNumber}`);

  await page.getByLabel("Street").fill(`${data.shippingAddress.street}`);
  await expect(page.getByLabel("Street")).toHaveValue(`${data.shippingAddress.street}`);

  await page.getByLabel("City").fill(`${data.shippingAddress.city}`);
  await expect(page.getByLabel("City")).toHaveValue(`${data.shippingAddress.city}`);

  await page.getByLabel("State").fill(`${data.shippingAddress.state}`);
  await expect(page.getByLabel("State")).toHaveValue(`${data.shippingAddress.state}`);

  await expect(page.locator('[data-test="proceed-3"]')).toBeVisible();

})
}


