// Author: Wanissha Yeekaday
// Module: Checkout
// Date: 17/06/2026
// Total: 14
import { test, expect } from "@playwright/test";
import data from "../../tests-data/checkout/negative-data.json"

let id = 1
test.beforeEach(async ({ page }) => {
    await page.goto(data.url.home);
})

test(`TC_CHK_${String(id++).padStart(3, '0')} Verify checkout unsuccessfully if user doesn't select item.`, async ({ page }) => {
  expect(page.url()).toBe(data.url.home);
  await expect(page.locator('[data-test="nav-cart"]')).toBeHidden();
});

test(`TC_CHK_${String(id++).padStart(3, '0')} Verify checkout unsuccessfully with empty cart.`, async ({ page }) => {
    await expect(page.url()).toBe(data.url.home);
    await page.getByText(data.products.product1).click();
    await page.getByRole("button", { name: "Add to cart" }).click();
    await expect(page.getByRole("alert").filter({ hasText: data.expected.addToCartMessage })).toBeVisible();
    await page.locator('[data-test="nav-cart"]').click();
    await page.locator('.btn.btn-danger').click();
    await expect(page.getByRole('alert', { name: data.expected.deleteProductMessage })).toBeVisible();
    await expect(page.getByText(data.expected.cartEmptyMessage)).toBeVisible();
}); 

for (let testcase of data.emptyLogin) {

    let login = {
        ...data.login,
        [testcase.field]: testcase.value
    };

    test(`TC_CHK_${String(id++).padStart(3, '0')} Verify checkout unsuccessfully ${testcase.title}.`, async ({ page }) => {
    await expect(page.url()).toBe(data.url.home);
    await page.getByText(data.products.product1).click();
    await page.getByRole("button", { name: "Add to cart" }).click();
    await expect(page.getByRole("alert").filter({ hasText: data.expected.addToCartMessage })).toBeVisible();
    await page.locator('[data-test="nav-cart"]').click(); 
    await page.locator('[data-test="proceed-1"]').click();
    await page.locator('[data-test="email"]').fill(login.email);
    await page.locator('[data-test="password"]').fill(login.password);
    await page.getByRole("button", {name: "Login"}).click();
    await expect(page.locator(`#${testcase["error-locator"]}`)).toHaveText(testcase.expected)
});
}

for (let testcase of data.emptyFields) {
  test(
    `TC_CHK_${String(id++).padStart(3, '0')} Verify checkout unsuccessfully with ${testcase.title}`,
    async ({ page }) => {

      let address = {
        ...data.shippingAddress,
        [testcase.field]: testcase.value
      };

      await expect(page.url()).toBe(data.url.home);

      await page.getByText(data.products.product1, { exact: true }).click();
      await page.getByRole("button", { name: "Add to cart" }).click();

      await expect(
        page.getByRole("alert").filter({
          hasText: data.expected.addToCartMessage
        })
      ).toBeVisible();

      await page.locator('[data-test="nav-home"]').click();

      await page.getByText(data.products.product2, { exact: true }).click();
      await page.getByRole("button", { name: "Add to cart" }).click();

      await expect(
        page.getByRole("alert").filter({
          hasText: data.expected.addToCartMessage
        })
      ).toBeVisible();

      await page.locator('[data-test="nav-cart"]').click();
      await page.locator('[data-test="proceed-1"]').click();

      await page.locator('[data-test="email"]').fill(data.login.email);
      await page.locator('[data-test="password"]').fill(data.login.password);
      await page.getByRole("button", { name: "Login" }).click();

      await page.locator('[data-test="proceed-2"]').click();

      await page
        .getByLabel("Country")
        .selectOption({ label: address.country.label });

      await expect(page.getByLabel("Country"))
        .toHaveValue(address.country.value);

      await page.getByLabel("Postal code").fill(address.postalCode);
      await expect(page.getByLabel("Postal code")).toHaveValue(address.postalCode)

      await page.getByLabel("House number").fill(address.houseNumber);
      await expect(page.getByLabel("House number")).toHaveValue(address.houseNumber)
      
      await page.getByLabel("Street").fill(address.street);
      await expect(page.getByLabel("Street")).toHaveValue(address.street)

      await page.getByLabel("City").fill(address.city);
      await expect(page.getByLabel("City")).toHaveValue(address.city)

      await page.getByLabel("State").fill(address.state);
      await expect(page.getByLabel("State")).toHaveValue(address.state)

      await expect(page.locator('[data-test="proceed-3"]')).toBeDisabled();
    }
  );
}


for (let testcase of data.lengthCases) {
    test(`TC_CHK_${String(id++).padStart(3, "0")} Verify checkout unsuccessfully with ${testcase.title}.`, async ({page}) => {
    let address = {
        ...data.shippingAddress,
        [testcase.field]: testcase.value
    }
      await expect(page.url()).toBe(data.url.home);

      await page.getByText(data.products.product1, { exact: true }).click();
      await page.getByRole("button", { name: "Add to cart" }).click();

      await expect(
        page.getByRole("alert").filter({
          hasText: data.expected.addToCartMessage
        })
      ).toBeVisible();

      await page.locator('[data-test="nav-home"]').click();

      await page.getByText(data.products.product2, { exact: true }).click();
      await page.getByRole("button", { name: "Add to cart" }).click();

      await expect(
        page.getByRole("alert").filter({
          hasText: data.expected.addToCartMessage
        })
      ).toBeVisible();

      await page.locator('[data-test="nav-cart"]').click();
      await page.locator('[data-test="proceed-1"]').click();

      await page.locator('[data-test="email"]').fill(data.login.email);
      await page.locator('[data-test="password"]').fill(data.login.password);
      await page.getByRole("button", { name: "Login" }).click();

      await page.locator('[data-test="proceed-2"]').click();

      await page
        .getByLabel("Country")
        .selectOption({ label: address.country.label });

      await expect(page.getByLabel("Country"))
        .toHaveValue(address.country.value);

      await page.getByLabel("Postal code").fill(address.postalCode);
      await expect(page.getByLabel("Postal code")).toHaveValue(address.postalCode)

      await page.getByLabel("House number").fill(address.houseNumber);
      await expect(page.getByLabel("House number")).toHaveValue(address.houseNumber)
      
      await page.getByLabel("Street").fill(address.street);
      await expect(page.getByLabel("Street")).toHaveValue(address.street)

      await page.getByLabel("City").fill(address.city);
      await expect(page.getByLabel("City")).toHaveValue(address.city)

      await page.getByLabel("State").fill(address.state);
      await expect(page.getByLabel("State")).toHaveValue(address.state)

      if (testcase.hasAlert) {
        await expect(page.getByRole("alert")).toHaveText(testcase.expected);
    }
    await expect(page.locator('[data-test="proceed-3"]')).toBeDisabled();
})
}

