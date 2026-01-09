import { test, expect } from '@playwright/test';

test('Verifing the getByRole locator',async({page})=>{
  //Element type       Role name   Example HTML
  //Button             button      <button>Submit</button>
  //Link               link        <a href="/home">Home</a>
  //Text box           textbox     <input type="text" placeholder="Username" />
  //Checkbox           checkbox    <input type="checkbox">
  //Radio button       radio       <input type="radio">
  //Heading            heading     <h1>Welcome</h1>
  //Image              img         <img alt="Logo">
  //Combobox/dropdown  combobox    <select>...</select>
  //Table              table       <table>...</table>
  //Row                row         <tr>...</tr>
  //Cell               cell        <td>...</td>
  //Alert              alert       <div role="alert">Error!</div>

 // page.getByRole('checkbox', { checked: true });
//page.getByRole('button', { pressed: true });
//page.getByRole('option', { selected: true });
//page.getByRole('heading', { level: 2 });
//disabled: true → find disabled elements
//hidden: true → include hidden elements in search
//page.getByRole('button', { name: 'Submit', disabled: true });

//Option       Description                       Example
//name         Match accessible name             { name: 'Login' }
//exact        Match exact name                  { name: 'Login', exact: true }
//checked      Checkbox/radio state              { checked: true }
//pressed      Button pressed state              { pressed: true }
//selected     Option selected                   { selected: true }
//level        Heading level                     { level: 2 }
//disabled     Include disabled elements         { disabled: true }
//hidden       Include hidden elements           { hidden: true }
   await page.goto('https://www.saucedemo.com/');
   const username= page.getByRole('textbox',{name:'Username'});
   const password=page.getByRole('textbox',{name:'Password'});
   const loginbutton=page.locator('[data-test="login-button"]');
   await username.fill('standard_user');
   await password.fill('secret_sauce');
   await page.getByRole('button',{name:'Login',exact:true}).click();
   //await loginbutton.click();
   await page.waitForTimeout(5000);
    await page.close();
})

test('Verifing the getByText locator',async({page})=>{
 await page.goto('https://www.saucedemo.com/');
 await expect(page.getByText('Swag Labs')).toBeVisible(); 
 await expect(page.getByText('swag labs',{ exact:true,ignoreCase: true })).toBeVisible(); 
 await page.close();
})

test('Verifing the getByPlaceholder locator',async({page})=>{
 await page.goto('https://www.saucedemo.com/');
 await page.getByPlaceholder('Username').fill('standard_user');
 await page.getByPlaceholder('Password',{ exact:true,ignoreCase: false }).fill('secret_sauce');
 await page.getByRole('button',{name:'Login',exact:true,ignoreCase: false }).click();
 await page.close();
}) 
