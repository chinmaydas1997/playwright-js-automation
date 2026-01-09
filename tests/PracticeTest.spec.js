import { test, expect } from '@playwright/test';
//Imports Playwright’s test (to define tests) and expect (for assertions).
//@playwright/test is the Playwright Test Runner package.

test('Invalid login shows error message', async ({ page }) => {
//Defines a test case named “Invalid login shows error message”.
//The page object is provided automatically by Playwright — it represents a browser tab.
//This would ❌ fail because page.goto() returns a Promise, and Playwright wouldn’t know when it’s done.
//You’d see an error like:"SyntaxError: await is only valid in async functions"
  await page.goto('https://www.saucedemo.com/');
 /*Navigates the browser to the given URL (SauceDemo login page).
await ensures it waits until the page is fully loaded before moving to the next step.*/
  await page.locator('[data-test="username"]').fill('standard_user');
  //No need to click() before fill() — Playwright automatically focuses the field.
  await page.locator('[data-test="password"]').fill('ertyutrewewrt');
  await page.locator('[data-test="login-button"]').click();
  //Finds and clicks the Login button to submit credentials.
  await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service');
//After login attempt, Playwright waits for the error message element ([data-test="error"]).
//Then checks that its text contains the expected message.
await page.close();
});

test('Verifing the visibility button of chrome',async({page})=>{
   await page.goto('https://www.saucedemo.com/');
   const username= page.locator('[data-test="username"]');
   const password=page.locator('[data-test="password"]');
   const loginbutton=page.locator('[data-test="login-button"]');
   await username.fill('standard_user');
   await password.fill('secret_sauce');
   await page.getByRole('button',{name:'Login',exact:true}).click();
   //await loginbutton.click();
   await page.waitForTimeout(5000);
    await page.close();
})

test('Colour validation of Login button',async({page})=>{
  //Background color        toHaveCSS('background-color', 'rgb(255, 0, 0)') 
  //Text color              toHaveCSS('color', 'rgb(255, 255, 255)')
  //Border color            toHaveCSS('border-color', 'rgb(0, 0, 0)')
  //Hover color             .hover() before toHaveCSS()
  //Dynamic check           .evaluate(el => getComputedStyle(el).backgroundColor)
 await page.goto('https://www.saucedemo.com/');
 const login_but= page.getByRole('button',{name:'Login'})
 // Step 3: Print the background color (to know exact RGB)
 const bgColor = await login_but.evaluate(el => getComputedStyle(el).backgroundColor);
  console.log('Login button background color is:', bgColor);
  const textColor = await loginButton.evaluate(el => getComputedStyle(el).color);
  console.log('Login button text color is:', textColor);
  // Step 4: Validate the expected color
  await expect(login_but).toHaveCSS('background-color', 'rgb(61, 220, 145)'); 
 await page.close();
}) 

test('Validate Add to cart button border on saucedemo', async ({ page }) => {
  // Step 1: Navigate to the site
  await page.goto('https://www.saucedemo.com/');

  // Step 2: Login to reach product page
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Step 3: Locate the first "Add to cart" button
  const addToCartButton = page.getByRole('button', { name: 'Add to cart' }).first();

  // Step 4: Log actual border details (for reference)
  const borderColor = await addToCartButton.evaluate(el => getComputedStyle(el).borderColor);
  const borderWidth = await addToCartButton.evaluate(el => getComputedStyle(el).borderWidth);
  const borderStyle = await addToCartButton.evaluate(el => getComputedStyle(el).borderStyle);

  console.log('Border color:', borderColor);
  console.log('Border width:', borderWidth);
  console.log('Border style:', borderStyle);

  // Step 5: Validate expected border properties
  await expect(addToCartButton).toHaveCSS('border-color', 'rgb(19, 35, 34)');
  await expect(addToCartButton).toHaveCSS('border-style', 'solid');
  await expect(addToCartButton).toHaveCSS('border-width', '0.8px');
});

test('Login with valid user and check the dropdowns',async({ page }) =>{
   await page.goto('https://www.saucedemo.com/');
   const username= page.locator('[data-test="username"]');
   const password=page.locator('[data-test="password"]');
   const loginbutton=page.locator('[data-test="login-button"]');
   await username.fill('standard_user');
   await password.fill('secret_sauce');
   await loginbutton.click();
   const dropdown=page.locator('select');
   const option= await dropdown.locator('option').allTextContents();
   console.log('Dropdown options: ',option);
   const option1=await dropdown.locator('option').allInnerTexts();
   console.log('dropdown values: ',option1);
   const expectedOption= ['Name (A to Z)','Name (Z to A)','Price (low to high)','Price (high to low)'];
   await expect(option.length).toBe(4);
   await expect(option).toEqual(expectedOption);
   //await dropdown.selectOption({label : 'Price (high to low)'});
   //await dropdown.selectOption({index: 3});
   await dropdown.selectOption({value:'hilo'});
   await page.waitForTimeout(5000);
  
})

test('Window handdle',async({browser}) =>{
   // Create a new browser context and page
  const context= await browser.newContext();
  const page=await context.newPage();
  await page.goto('https://demoqa.com/');
  await page.getByText('Alerts, Frame & Windows').click();
  //await page.getByText('Browser Windows').click();
  //await page.getByRole('listitem',{name:'Browser Windows'}).click();
  await page.locator('text=Browser Windows').click();
  // Listen for new page (window/tab) opening
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),      // Waits for the new page
    page.click('#windowButton')        // Clicks the button that opens it
  ]);
  await newPage.setViewportSize({ width: 1920, height: 1080 });
   // Wait until the new page is fully loaded
  await newPage.waitForLoadState();
  // Print titles of both windows
  console.log('Parent Page Title:', await page.title());
  console.log('New Window Title:', await newPage.title());

  // Do something in the new window
  const text = await newPage.textContent('body');
  console.log('Text in new window:', text);
  
  // Close the new page
  await newPage.close();

  // Continue with the parent page
  await page.click('#messageWindowButton'); // another example
  await context.close();
})   