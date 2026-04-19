import { test as base } from 'playwright-bdd';
import { loginpage } from '../page/login.page';

export const test = base.extend<{ loginpage: loginpage }>({
  loginpage: async (
    { page }: { page: import('@playwright/test').Page },
    use: (fixture: loginpage) => Promise<void>
  ) => {
    await use(new loginpage(page));
  },
});