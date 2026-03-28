// import { test as setup, expect } from '@playwright/test';
// import { LoginPage } from '../pages/LoginPage';
//
// const authFile = 'playwright/.auth/user.json';
//
// setup('authenticate as regular user', async ({ page }) => {
//     const loginPage = new LoginPage(page);
//
//     await loginPage.goto();
//
//     const username = process.env.WIKI_USERNAME!;
//     const password = process.env.WIKI_PASSWORD!;
//
//     await loginPage.login(username, password);
//
//
//     await page.context().storageState({ path: authFile });
//
//     console.log(`✅ Auth state saved to ${authFile}`);
// });

import { test as setup } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import * as fs from 'fs';
import * as path from 'path';

const authFile = path.resolve(__dirname, '../.auth/user.json');

setup('authenticate as regular user', async ({ page }) => {
    if (fs.existsSync(authFile)) {
        console.log(`Auth state already exists at ${authFile}, skipping login`);
        return;
    }

    const loginPage = new LoginPage(page);

    await loginPage.goto();

    const username = process.env.WIKI_USERNAME!;
    const password = process.env.WIKI_PASSWORD!;

    await loginPage.login(username, password);

    await page.context().storageState({ path: authFile });

    console.log(`✅ Auth state saved to ${authFile}`);
});