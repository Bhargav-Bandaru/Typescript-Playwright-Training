import { expect, Locator, Page, test } from '@playwright/test';

async function openKeyboardPracticePage(page: Page): Promise<void> {
    await page.setContent(`
        <html>
            <body style="font-family: Arial; padding: 20px">
                <label for="name">Name</label>
                <input id="name" type="text" placeholder="Enter name" />

                <label for="notes">Notes</label>
                <textarea id="notes" placeholder="Enter notes"></textarea>

                <label for="country">Country</label>
                <select id="country">
                    <option>India</option>
                    <option>USA</option>
                    <option>UK</option>
                </select>

                <button id="submit">Submit</button>
                <p id="result"></p>

                <script>
                    document.querySelector('#submit').addEventListener('click', () => {
                        document.querySelector('#result').textContent = 'Submitted';
                    });
                </script>
            </body>
        </html>
    `);
    await page.waitForTimeout(800);
}

async function typeText(locator: Locator, text: string): Promise<void> {
    await locator.fill('');
    await locator.type(text, { delay: 150 });
}

async function pressKey(page: Page, key: string): Promise<void> {
    await page.keyboard.press(key);
    await page.waitForTimeout(500);
}

async function pressShortcut(
    page: Page,
    modifier: 'Control' | 'Meta' | 'Alt' | 'Shift',
    key: string
): Promise<void> {
    await page.keyboard.press(`${modifier}+${key}`);
    await page.waitForTimeout(500);
}

async function selectAllAndReplace(
    locator: Locator,
    replacementText: string
): Promise<void> {
    await locator.focus();
    await locator.press('Control+A');
    await locator.page().waitForTimeout(500);
    await locator.press('Backspace');
    await locator.page().waitForTimeout(500);
    await locator.type(replacementText);
}

async function moveByTab(page: Page, numberOfTabs: number): Promise<void> {
    for (let tabCount = 0; tabCount < numberOfTabs; tabCount++) {
        await page.keyboard.press('Tab');
    }
}

test('type text and press Tab', async ({ page }) => {
    await openKeyboardPracticePage(page);

    const nameInput = page.locator('#name');
    await nameInput.focus();
    await typeText(nameInput, 'Vamsi');
    await pressKey(page, 'Tab');

    await expect(nameInput).toHaveValue('Vamsi');
    await expect(page.locator('#notes')).toBeFocused();
});

test('select all and replace text using keyboard', async ({ page }) => {
    await openKeyboardPracticePage(page);

    const nameInput = page.locator('#name');
    await nameInput.fill('Old Name');
    await selectAllAndReplace(nameInput, 'New Name');

    await expect(nameInput).toHaveValue('New Name');
});

test('clear text and navigate using keyboard arrows', async ({ page }) => {
    await openKeyboardPracticePage(page);

    const country = page.locator('#country');
    await country.focus();
    await pressKey(page, 'Home');
    await pressKey(page, 'ArrowDown');

    await expect(country).toHaveValue('USA');
});

test('use Control+A and Backspace', async ({ page }) => {
    await openKeyboardPracticePage(page);

    const notes = page.locator('#notes');
    await typeText(notes, 'Text to clear');
    await notes.focus();
    await pressShortcut(page, 'Control', 'A');
    await pressKey(page, 'Backspace');

    await expect(notes).toHaveValue('');
});

test('press Enter on a button', async ({ page }) => {
    await openKeyboardPracticePage(page);

    const submitButton = page.locator('#submit');
    await submitButton.focus();
    await pressKey(page, 'Enter');

    await expect(page.locator('#result')).toHaveText('Submitted');
});

test('move between controls using Tab', async ({ page }) => {
    await openKeyboardPracticePage(page);

    await page.locator('#name').focus();
    await moveByTab(page, 1);
    await expect(page.locator('#notes')).toBeFocused();

    await moveByTab(page, 1);
    await expect(page.locator('#country')).toBeFocused();

    await moveByTab(page, 1);
    await expect(page.locator('#submit')).toBeFocused();
});