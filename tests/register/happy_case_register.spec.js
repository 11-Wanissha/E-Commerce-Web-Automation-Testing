// Author: Wanissha Yeekaday
// Module: Register
// Date: 17/06/2026
// Total: 1
import { test, expect } from '@playwright/test';
import data from '../../tests-data/register/happy-data.json'

let id = 1
let user = data.validUser
let url = data.url
let title = data.title

test(`TC_REG_${String(id++).padStart(3, '0')} Register successfully with valid data.`, async ({ page }) => {
  await page.goto(url.registerURL);

  await expect(page).toHaveTitle(title.title);

  await page.getByLabel("First name").fill(user.firstname)
  await expect(page.getByLabel("First name")).toHaveValue(user.firstname)

  await page.getByLabel("Last name").fill(user.lastname)
  await expect(page.getByLabel("Last name")).toHaveValue(user.lastname)
  
  await page.getByLabel("Date of Birth").fill(user.dateOfBirth)
  await expect(page.getByLabel("Date of Birth")).toHaveValue(user.dateOfBirth)

  await page.getByLabel("Country").selectOption({ label: user.country.label })
  await expect(page.getByLabel("Country")).toHaveValue(user.country.value)

  await page.getByLabel("Postal code").fill(user.postalCode)
  await expect(page.getByLabel("Postal code")).toHaveValue(user.postalCode)
  
  await page.getByLabel("House number").fill(user.houseNumber)
  await expect(page.getByLabel("House number")).toHaveValue(user.houseNumber)

  await page.getByLabel("Street").fill(user.street)
  await expect(page.getByLabel("Street")).toHaveValue(user.street)

  await page.getByLabel("City").fill(user.city)
  await expect(page.getByLabel("City")).toHaveValue(user.city)

  await page.getByLabel("State").fill(user.state)
  await expect(page.getByLabel("State")).toHaveValue(user.state)

  await page.getByLabel("Phone").fill(user.phone)
  await expect(page.getByLabel("Phone")).toHaveValue(user.phone)

  let email = `test_${Math.random().toString(36).substring(1,10)}@gmail.com`
  await page.getByLabel("Email address").fill(email)
  await expect(page.getByLabel("Email address")).toHaveValue(email)

  let password = `test${Date.now()}!@Ww`
  await page.getByLabel("Password").fill(password)
  await expect(page.getByLabel("Password")).toHaveValue(password) 

  await page.getByRole("button", { name: "Register"}).click();
  await page.waitForURL("**/auth/login");
  await expect(page).toHaveURL(url.loginURL)

  
});

