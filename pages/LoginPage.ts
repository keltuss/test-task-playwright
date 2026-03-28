// import { Page } from '@playwright/test';
//
// export class LoginPage {
//     constructor(private page: Page) {}
//
//     async goto() {
//         await this.page.goto('/wiki/Special:UserLogin');
//     }
//
//     async login(username: string, password: string) {
//         await this.page.fill('#wpName1', username);
//         await this.page.fill('#wpPassword1', password);
//
//         await Promise.all([
//             this.page.waitForNavigation(),
//             this.page.click('#wpLoginAttempt'),
//         ]);
//     }
//
//     async isLoggedIn() {
//         return this.page.locator('#pt-userpage-2').isVisible();
//     }
// }

import {Page, Locator} from '@playwright/test';

export class LoginPage {
    readonly page: Page;

    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.usernameInput = page.locator('#wpName1');
        this.passwordInput = page.locator('#wpPassword1');
        this.loginButton = page.locator('#wpLoginAttempt');
    }

    async goto() {
        await this.page.goto('/wiki/Special:UserLogin');
    }

    async login(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);

        await Promise.all([
            this.page.waitForNavigation({waitUntil: 'networkidle'}),
            this.loginButton.click(),
        ]);
    }
}