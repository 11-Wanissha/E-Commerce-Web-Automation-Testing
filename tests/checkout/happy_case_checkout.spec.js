// Author: Wanissha Yeekaday
// Module: Checkout
// Date: 17/06/2026
// Total: 3
import { test, expect } from "@playwright/test";
import data from "../../tests-data/checkout/happy-data.json";

let id = 1;
const nextId = () => `TC_CHK_${String(id++).padStart(3, "0")}`;

test.beforeEach(async ({ page }) => {
  await page.goto(data.url.home);
});

// ---------- Helper functions ----------

async function addProductToCart(page, product) {
  await page.getByText(product, { exact: true }).click();
  await page.getByRole("button", { name: "Add to cart" }).click();
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(page.getByRole("alert")).toHaveText(data.expected.addToCartMessage);
}

async function loginUser(page, login) {
  await page.locator('a[data-test="nav-cart"]').click();
  await page.locator('[data-test="proceed-1"]').click();
  await page.locator('[data-test="email"]').fill(login.email);
  await page.locator('[data-test="password"]').fill(login.password);
  await page.locator('[data-test="login-submit"]').click();
}

// initialPostalCode lets edge-case postal tests enter a temporary value
// before the postcode-lookup response, then continue with the real address.
async function fillShippingAddress(page, address, initialPostalCode = address.postalCode) {
  await page.getByLabel("Country").selectOption({ label: address.country.label });
  await page.getByLabel("Postal code").fill(initialPostalCode);
  await expect(page.getByLabel("Postal code")).toHaveValue(initialPostalCode);
  await page.getByLabel("House number").fill(address.houseNumber);

  await page.waitForResponse((response) => response.url().includes("postcode-lookup"));

  await page.getByLabel("Country").selectOption({ label: address.country.label });
  await page.getByLabel("Postal code").fill(address.postalCode);
  await page.getByLabel("House number").fill(address.houseNumber);

  await expect(page.getByLabel("Country")).toHaveValue(address.country.value);
  await expect(page.getByLabel("Postal code")).toHaveValue(address.postalCode);
  await expect(page.getByLabel("House number")).toHaveValue(address.houseNumber);

  await page.getByLabel("Street").fill(address.street);
  await expect(page.getByLabel("Street")).toHaveValue(address.street);

  await page.getByLabel("City").fill(address.city);
  await expect(page.getByLabel("City")).toHaveValue(address.city);

  await page.getByLabel("State").fill(address.state);
  await expect(page.getByLabel("State")).toHaveValue(address.state);
}

async function fillPayment(page, payment) {
  await page.getByLabel("Payment").selectOption({ label: payment.method.label });
  await expect(page.getByLabel("Payment")).toHaveValue(payment.method.value);

  await page.locator('[data-test="credit_card_number"]').fill(payment.cardNumber);
  await expect(page.locator('[data-test="credit_card_number"]')).toHaveValue(payment.cardNumber);

  await page.locator('[data-test="expiration_date"]').fill(payment.expirationDate);
  await expect(page.locator('[data-test="expiration_date"]')).toHaveValue(payment.expirationDate);

  await page.locator('[data-test="cvv"]').fill(payment.cvv);
  await expect(page.locator('[data-test="cvv"]')).toHaveValue(payment.cvv);

  await page.locator('[data-test="card_holder_name"]').fill(payment.cardHolderName);
  await expect(page.locator('[data-test="card_holder_name"]')).toHaveValue(payment.cardHolderName);
}



test(`${nextId()} Checkout successfully`, async ({ page }) => {
  await expect(page.url()).toBe(data.url.home);

  await addProductToCart(page, data.products.product1);
  await loginUser(page, data.login);

  await page.locator('[data-test="proceed-2"]').click();
  await fillShippingAddress(page, data.shippingAddress);

  await page.locator('[data-test="proceed-3"]').click();
  await fillPayment(page, data.payment);

  await page.locator('[data-test="finish"]').click();
  await expect(page.locator('[data-test="payment-success-message"]')).toHaveText(
    data.expected.paymentSuccessMessage
  );
});

for (const postal of data.postalCases) {
  test(`${nextId()} Checkout successfully with ${postal.title}`, async ({ page }) => {
    await expect(page.url()).toBe(data.url.home);

    await addProductToCart(page, data.products.product1);
    await loginUser(page, data.login);

    await page.locator('[data-test="proceed-2"]').click();
    await fillShippingAddress(page, data.shippingAddress, postal.postalCode);

    await expect(page.locator('[data-test="proceed-3"]')).toBeVisible();
  });
}