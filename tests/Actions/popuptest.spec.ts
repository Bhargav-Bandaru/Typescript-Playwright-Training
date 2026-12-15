import {test,expect} from '@playwright/test';

test('Alert with OK', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  await page.click('//button[normalize-space()="Simple Alert"]');
  await page.waitForTimeout(2000);

  //Enabling Dilaog window handler
  page.on('dialog', async dialog=>{
    expect(dialog.type()).toContain('alert')
    expect(dialog.message()).toContain('I am an alert box!')
    await page.waitForTimeout(2000);
    await dialog.accept();
    
  })
  
 
});

test('Confirmation Dialod-Alert with OK and cancel', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  //Enabling dialog window handler
  page.on('dialog', async dialog=>{
   await page.waitForTimeout(2000);
   //await dialog.accept(); // close by using OK button
    await dialog.dismiss(); // close by using cancel

  })
  await page.click('//button[@id="confirmBtn"]');
 // await expect(page.locator('//p[@id="demo"]')).toHaveText('You pressed OK!')
  await page.waitForTimeout(2000);
 
});

test('Prompt Dialog', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  //Enabling dialog window handler
  page.on('dialog', async dialog=>{
    expect(dialog.type()).toContain('prompt')
    expect(dialog.message()).toContain('Please enter your name:')
    expect(dialog.defaultValue()).toContain('Harry Potter')
     await page.waitForTimeout(2000);
    await dialog.accept('Vamsi');   

  })
  await page.click('//button[@id="promptBtn"]');
 // await expect(page.locator('//p[@id="demo"]')).toHaveText('Hello John! How are you today?')

await page.waitForTimeout(2000);
 
});