import { test, expect } from '@playwright/test';

test("Selecting the Past Date", async ({ page }) => {
     await page.goto('https://testautomationpractice.blogspot.com/')

 //date picker
    const year="2022"
    const month="March"
    const date="25"

    await page.click('#datepicker')  // opens calender

    while(true)
    {
        const currentYear=await page.locator('.ui-datepicker-year').textContent()
        const currentMonth=await page.locator('.ui-datepicker-month').textContent()

        if(currentYear == year && currentMonth==month)
        {
            break;
        }

       // await page.locator('[title="Next"]').click() //Next
        await page.locator('[title="Prev"]').click() //Previous
    }
    const dates=await page.$$("//a[@class='ui-state-default']")
  //date selection - wihout loop
    await page.click(`//a[@class='ui-state-default'][text()='${date}']`)
    await page.waitForTimeout(8000);

});


test("Selecting the Future Date", async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')

    const year = '2027'
    const month = 'January'
    const date = '25'
    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ]
    const targetMonth = new Date(Number(year), months.indexOf(month), 1)

    await page.locator('#datepicker').click()

    let targetMonthSelected = false
    for (let attempt = 0; attempt < 120; attempt++) {
        const displayedYear = Number(await page.locator('.ui-datepicker-year').textContent())
        const displayedMonthName = await page.locator('.ui-datepicker-month').textContent()
        const displayedMonth = new Date(
            displayedYear,
            months.indexOf(displayedMonthName ?? ''),
            1
        )

        if (displayedMonth.getTime() === targetMonth.getTime()) {
            targetMonthSelected = true
            break
        }

        await page.locator(displayedMonth < targetMonth ? '[title="Next"]' : '[title="Prev"]').click()
    }

    expect(targetMonthSelected, `Could not navigate to ${month} ${year}`).toBe(true)

    await page.locator('.ui-datepicker-calendar a.ui-state-default')
        .filter({ hasText: new RegExp(`^${date}$`) })
        .click()
    await expect(page.locator('#datepicker')).toHaveValue('01/25/2027')
    await page.waitForTimeout(5000);
});

test("Selecting the desired date", async ({ page }) => {
     await page.goto('https://testautomationpractice.blogspot.com/')
     await page.fill('#datepicker','03/15/2024')
    await page.waitForTimeout(5000);

});