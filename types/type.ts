import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';

export interface SampleRegistration {
  email: string,
  password: string,
  confirmPassword: string,
}

export interface ExpectedPasswordRules {
  rule: string;
}


export interface AppConfig {
  baseUrl: string;
  apiDocsUrl:string;
}


export interface AppFixture {
  app: {
    loginPage: LoginPage;
    registerPage: RegisterPage;
  };
  registrationUser:SampleRegistration 
;
}