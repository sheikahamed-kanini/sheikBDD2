import{createBdd} from 'playwright-bdd';
import{loginpage} from'../page/login.page';

const{Given,When,Then} = createBdd();
Given('User enter the URL', async ({page}) => {
  const loginPage=new loginpage(page);
  await loginPage.navigatetoURL();
});

When('User enter the username & password', async ({}) => {
  // Step: When User enter the username & password
  // From: features\login.feature:5:3
});

Then('User Click the login button', async ({}) => {
  // Step: Then User Click the login button
  // From: features\login.feature:6:3
});

Then('User navigate to the product page', async ({}) => {
  // Step: Then User navigate to the product page
  // From: features\login.feature:7:3
});