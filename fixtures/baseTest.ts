import {test as base} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { sampleRegistration } from '../utils/testData';
import {AppFixture} from '../types/type'

export const test = base.extend<AppFixture>({
  app: async ({ page }, use) => {
    await use({
      loginPage: new LoginPage(page),
      registerPage: new RegisterPage(page),
    });
  },
  registrationUser: async ({}, use) => {
    await use({ ...sampleRegistration });
  },
});

export const expect = test.expect;