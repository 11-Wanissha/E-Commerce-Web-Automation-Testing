import { test as setup, expect} from '@playwright/test';
import path from 'path'

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({page}) => {
    await page.goto("https://practicesoftwaretesting.com/auth/login");
    await page.getByLabel("Email address *").fill("weerapat@gmail.com")
    await page.getByLabel("Password *").fill("Ocean88#Wave")
    await page.locator('[data-test="login-submit"]').click()
   
    await expect(page.locator('[data-test="nav-home"]')).toBeVisible();
    await page.context().storageState({ path: authFile });

    
})



