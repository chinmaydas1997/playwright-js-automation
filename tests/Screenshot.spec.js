import { test, expect } from '@playwright/test';

test('Take screenshot in playwright', async ({ page }) => {
  await page.goto('https://www.youtube.com/');
  const searchbox=page.getByRole('combobox',{name:'search'});
  await searchbox.click();
  await searchbox.fill('testers talk');
   // Step 3: Wait for the dropdown suggestions to appear
   //const searchdata=page.getByRole('presentation',{name:'testers talk'});
  //await page.waitForSelector(searchdata);
    // Step 4: Locate and click on the specific suggestion 'testers talk'
  //const suggestion = searchdata.filter({ hasText: 'testers talk' });
  //await suggestion.first().click();
  await page.waitForTimeout(2000); // allow dropdown to appear

  const suggestion = page.getByText('testers talk');
  await expect(suggestion.first()).toBeVisible();
  await suggestion.first().click();
   await page.waitForTimeout(2000);
   //element screenshot
  await page.locator('#content-section').screenshot({path:'./Screenshot/element.png'});
  //page screen shot
await page.screenshot({path:'./Screenshot/page.png'});
//fullpage screenshot
await page.screenshot({path:'./Screenshot/page1.png',fullPage: true});
});