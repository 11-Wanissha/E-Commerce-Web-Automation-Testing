// Author: Wanissha Yeekaday
// Module: Register
// Date: 17/06/2026
// Total: 21
import { test, expect } from '@playwright/test';
import data from '../../tests-data/register/negative-data.json'

let id = 1
let url = data.url
let title = data.title
let cases = [
  data.emptyFirstName,
  data.emptyLastName,
  data.emptyEmail,
  data.emptyPassword,
  data.duplicateEmail,
  data.futureDateOfBirth
]

for (let testcase of cases) {
  let user = {
    ...data.validUser,
    ...testcase
  }

test(`TC_REG_${String(id++).padStart(3, '0')} Register unsuccessfully with ${testcase.title}.`, async ({ page }) => {
  await page.goto(`${url.registerURL}`);

  await expect(page).toHaveTitle(`${title.title}`);

  await page.getByLabel("First name").fill(user.firstname)
  await expect(page.getByLabel("First name")).toHaveValue(user.firstname)

  await page.getByLabel("Last name").fill(user.lastname)
  await expect(page.getByLabel("Last name")).toHaveValue(user.lastname)
  
  await page.getByLabel("Date of Birth").fill(user.dateOfBirth)
  await expect(page.getByLabel("Date of Birth")).toHaveValue(user.dateOfBirth)

  await page.getByLabel("Country").selectOption({ label: user.country.label})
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

  await page.getByLabel("Email address").fill(user.email)
  await expect(page.getByLabel("Email address")).toHaveValue(user.email)

  await page.getByLabel("Password").fill(user.password)
  await expect(page.getByLabel("Password")).toHaveValue(user.password)

  await page.getByRole("button", { name: "Register"}).click();
  await expect(page).toHaveURL(/register/)

  await expect(page.locator(`[data-test="${testcase['error-locator']}"]`)).toBeVisible()
  await expect(page.locator(`[data-test="${testcase['error-locator']}"]`)).toHaveText(testcase.expected)
  
});
}

let emailCases = data.invalidEmail
for (let email of emailCases) {
  let user = {
    ...data.validUser,
    ...email
  }
  test(`TC_REG_${String(id++).padStart(3, '0')} Register unsuccessfully with ${email.title} : ${email.email}`, async ({ page }) => {
  await page.goto(`${url.registerURL}`);

  await expect(page).toHaveTitle(`${title.title}`);
 
  await page.getByLabel("First name").fill(user.firstname)
  await expect(page.getByLabel("First name")).toHaveValue(user.firstname)

  await page.getByLabel("Last name").fill(user.lastname)
  await expect(page.getByLabel("Last name")).toHaveValue(user.lastname)
  
  await page.getByLabel("Date of Birth").fill(user.dateOfBirth)
  await expect(page.getByLabel("Date of Birth")).toHaveValue(user.dateOfBirth)

  await page.getByLabel("Country").selectOption({ label: user.country.label})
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
 
  await page.getByLabel("Email address").fill(`${email.email}`)
  await expect(page.getByLabel("Email address")).toHaveValue(`${email.email}`)

  await page.getByLabel("Password").fill(user.password)
  await expect(page.getByLabel("Password")).toHaveValue(user.password)

  await page.getByRole("button", { name: "Register"}).click();
  await expect(page).toHaveURL(/register/)

  await expect(page.locator(`[data-test="${email['error-locator']}"]`)).toBeVisible()
  await expect(page.locator(`[data-test="${email['error-locator']}"]`)).toHaveText(`${email.expected}`)
  
});
}

let passwordCases = data.weakPassword
for (let password of passwordCases) {
  let user = {
    ...data.validUser,
    ...passwordCases
  }
  test(`TC_REG_${String(id++).padStart(3, '0')} Register unsuccessfully with ${password.title} : ${password.password}.`, async ({ page }) => {
  await page.goto(`${url.registerURL}`);

  await expect(page).toHaveTitle(`${title.title}`);
  await page.getByLabel("First name").fill(user.firstname)
  await expect(page.getByLabel("First name")).toHaveValue(user.firstname)

  await page.getByLabel("Last name").fill(user.lastname)
  await expect(page.getByLabel("Last name")).toHaveValue(user.lastname)
  
  await page.getByLabel("Date of Birth").fill(user.dateOfBirth)
  await expect(page.getByLabel("Date of Birth")).toHaveValue(user.dateOfBirth)

  await page.getByLabel("Country").selectOption({ label: user.country.label})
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

  await page.getByLabel("Email address").fill(`${user.email}`)
  await expect(page.getByLabel("Email address")).toHaveValue(`${user.email}`)


  await page.getByLabel("Password").fill(`${password.password}`)
  await expect(page.getByLabel("Password")).toHaveValue(`${password.password}`)

  await page.getByRole("button", { name: "Register"}).click();
  await expect(page).toHaveURL(/register/)

  await expect(page.locator(`[data-test="${password['error-locator']}"]`)).toBeVisible()
  await expect(page.locator(`[data-test="${password['error-locator']}"]`)).toHaveText(`${password.expected}`)
  
  });
}

