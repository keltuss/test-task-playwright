import {expect, test} from '@playwright/test';
import {PreferencesPage} from '../pages/PreferencesPage';

test.describe('User can switch interface language', () => {

    test.use({storageState: 'playwright/.auth/user.json'});

    test('Should change interface language successfully', async ({page}) => {
        const preferencesPage = new PreferencesPage(page);

        await test.step('Go to preferences', async () => {
            await preferencesPage.goto();
            await preferencesPage.openUserProfileTab();
        });

        await test.step('Change language to Estonian', async () => {
            await preferencesPage.changeLanguage('et - eesti');
            await expect(preferencesPage.saveButtonElement()).toBeEnabled();
            await Promise.all([
                preferencesPage.page.waitForNavigation({waitUntil: 'networkidle'}),
                preferencesPage.save()
            ]);
            await expect(preferencesPage.saveButtonElement()).toBeDisabled();
        });
        await test.step('Verify page header is displayed in Estonian', async () => {
            const headerText = await preferencesPage.getPageHeaderText();
            expect(headerText).toBe('Eelistused');
        });
        await test.step('Change language back to English', async () => {
            await preferencesPage.changeLanguage('en - English');
            await expect(preferencesPage.saveButtonElement()).toBeEnabled();
            await Promise.all([
                preferencesPage.page.waitForNavigation({waitUntil: 'networkidle'}),
                preferencesPage.save()
            ]);
            await expect(preferencesPage.saveButtonElement()).toBeDisabled();
        });
    });
});