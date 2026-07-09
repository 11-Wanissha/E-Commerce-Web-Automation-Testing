import { test as setup, expect} from '@playwright/test';
import path from 'path'
import data from "../tests-data/checkout/happy-data.json"


const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({page}) => {
    await page.goto(data.url.login);
    await page.getByLabel("Email address *").fill(data.login.email)
    await page.getByLabel("Password *").fill(data.login.password)
    await page.locator('[data-test="login-submit"]').click()
   
    await expect(page.locator('[data-test="nav-home"]')).toBeVisible();
    await page.context().storageState({ path: authFile });

    
})



