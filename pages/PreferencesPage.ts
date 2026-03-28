import { Page, Locator } from '@playwright/test';

export class PreferencesPage {
    readonly page: Page;

    readonly userProfileTab: Locator;
    readonly languageDropdown: Locator;
    readonly saveButton: Locator;
    readonly pageHeader: Locator;


    constructor(page: Page) {
        this.page = page;


        this.userProfileTab = page.locator('[role="tab"]').first();
        this.languageDropdown = page.locator('[role="combobox"]').first();
        this.saveButton = page.locator('button[type="submit"]');
        this.pageHeader = page.locator('h1#firstHeading');

    }

    async goto() {
        await this.page.goto('/wiki/Special:Preferences');
    }

    async openUserProfileTab() {
        await this.userProfileTab.click();
    }

    async changeLanguage(languageText: string) {
        await this.languageDropdown.click();
        await this.page.getByRole('option', { name: languageText }).click();
    }

    async save() {
        await this.saveButton.click();
    }

    saveButtonElement(): Locator {
        return this.page.locator('button[type="submit"]');
    }

    async getPageHeaderText() {
        return await this.pageHeader.textContent();
    }
}