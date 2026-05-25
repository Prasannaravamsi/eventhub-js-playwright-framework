import { Page } from '@playwright/test';
import { test, expect } from '../fixtures/baseTest';
import { SwaggerDocsPage } from'../pages/SwaggerDocsPage';
import { appConfig } from '../utils/appConfig';

test.describe('EventHub API docs link', () => {
  test('login page opens Swagger docs in a new tab', async ({ app }) => {
    await app.loginPage.goto();
    await app.loginPage.assertLoaded();

    const docsPage :Page = await app.loginPage.openSwaggerDocs();
    const swaggerDocsPage :SwaggerDocsPage= new SwaggerDocsPage(docsPage);

    await swaggerDocsPage.assertLoaded();

    await expect(docsPage).toHaveURL(appConfig.apiDocsUrl);
    await expect(swaggerDocsPage.authorizeButton).toBeVisible();
    await expect(swaggerDocsPage.authLoginLink).toBeVisible();
    await expect(swaggerDocsPage.serversCombobox).toBeVisible();
  });
});