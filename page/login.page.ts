
import{Page,expect} from'@playwright/test';
export class loginpage{
    constructor(private page: Page){}
       async navigatetoURL(){
        await this.page.goto('https://www.saucedemo.com/');
       }
    }
