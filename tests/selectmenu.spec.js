import { test, expect } from '@playwright/test';

test.describe('Select Menu Page Tests', () => {

  test.beforeEach(async ({ page }) => {
    // Update this URL to your actual application URL
    await page.goto('https://demoqa.com/select-menu');
    await page.waitForLoadState('networkidle');
  });

  // ─────────────────────────────────────────────
  // 1. Select Value (React-Select with opt-groups)
  // ─────────────────────────────────────────────
  test('Select Value - select an option from grouped dropdown', async ({ page }) => {
    const selectValueDropdown = page.locator('#withOptGroup');

    // Open the dropdown
    await selectValueDropdown.click();

    // Wait for the menu to appear and pick an option
    const option = page.locator('.select__menu, [class*="-menu"]').first();
    await expect(option).toBeVisible();

    // Select "Group 1, option 1"
    await page.getByText('Group 1, option 1').click();

    // Verify selected value
    const selectedValue = selectValueDropdown.locator('[class*="singleValue"]');
    await expect(selectedValue).toHaveText('Group 1, option 1');
  });

  test('Select Value - select Group 2, option 1', async ({ page }) => {
    const selectValueDropdown = page.locator('#withOptGroup');

    await selectValueDropdown.click();
    await page.getByText('Group 2, option 1').click();

    const selectedValue = selectValueDropdown.locator('[class*="singleValue"]');
    await expect(selectedValue).toHaveText('Group 2, option 1');
  });

  // ─────────────────────────────────────────────
  // 2. Select One (React-Select - title/salutation)
  // ─────────────────────────────────────────────
  test('Select One - select a title', async ({ page }) => {
    const selectOneDropdown = page.locator('#selectOne');

    await selectOneDropdown.click();

    // Choose "Mrs."
    await page.getByText('Mrs.').click();

    const selectedValue = selectOneDropdown.locator('[class*="singleValue"]');
    await expect(selectedValue).toHaveText('Mrs.');
  });

  test('Select One - verify default value is Mr.', async ({ page }) => {
    const selectOneDropdown = page.locator('#selectOne');

    const selectedValue = selectOneDropdown.locator('[class*="singleValue"]');
    await expect(selectedValue).toHaveText('Mr.');
  });

  test('Select One - cycle through all titles', async ({ page }) => {
    const titles = ['Mr.', 'Mrs.', 'Ms.', 'Dr.', 'Prof.', 'Other'];
    const selectOneDropdown = page.locator('#selectOne');

    for (const title of titles) {
      await selectOneDropdown.click();

      const menuOption = page.locator('[class*="-option"]', { hasText: title });
      if (await menuOption.count() > 0) {
        await menuOption.click();
        const selectedValue = selectOneDropdown.locator('[class*="singleValue"]');
        await expect(selectedValue).toHaveText(title);
      }
    }
  });

  // ─────────────────────────────────────────────
  // 3. Old Style Select Menu (native <select>)
  // ─────────────────────────────────────────────
  test('Old Style Select Menu - select a color by label', async ({ page }) => {
    const oldSelect = page.locator('#oldSelectMenu');

    await oldSelect.selectOption({ label: 'Blue' });
    await expect(oldSelect).toHaveValue('1');

    await oldSelect.selectOption({ label: 'Green' });
    await expect(oldSelect).toHaveValue('2');
  });

  test('Old Style Select Menu - select Yellow by value', async ({ page }) => {
    const oldSelect = page.locator('#oldSelectMenu');

    await oldSelect.selectOption({ value: '3' }); // Yellow
    await expect(oldSelect).toHaveValue('3');
  });

  test('Old Style Select Menu - verify all colors are present', async ({ page }) => {
    const oldSelect = page.locator('#oldSelectMenu');
    const expectedColors = [
      'Red', 'Blue', 'Green', 'Yellow', 'Purple',
      'Black', 'White', 'Voilet', 'Indigo', 'Magenta', 'Aqua'
    ];

    for (const color of expectedColors) {
      const option = oldSelect.locator(`option:has-text("${color}")`);
      await expect(option).toBeAttached();
    }
  });

  // ─────────────────────────────────────────────
  // 4. Multiselect Drop Down (React-Select)
  // ─────────────────────────────────────────────
  test('Multiselect drop down - select multiple options', async ({ page }) => {
    // The multiselect is the 4th react-select on the page
    const multiselect = page.locator('#react-select-4-input');

    await multiselect.click();

    // Select first visible option
    const firstOption = page.locator('[class*="-option"]').first();
    await firstOption.click();

    // Re-open and select another option
    await multiselect.click();
    const secondOption = page.locator('[class*="-option"]').first();
    await secondOption.click();

    // Verify at least one tag/value appears
    const multiValues = page.locator('[class*="multiValue"]');
    await expect(multiValues.first()).toBeVisible();
  });

  test('Multiselect drop down - remove a selected option', async ({ page }) => {
    const multiselect = page.locator('#react-select-4-input');
    await multiselect.click();

    // Pick an option
    await page.locator('[class*="-option"]').first().click();

    // Remove it using the × button on the tag
    const removeBtn = page.locator('[class*="multiValue"] [class*="remove"], [class*="multiValue__remove"]').first();
    await removeBtn.click();

    // Confirm no selected values remain (or fewer)
    const multiValues = page.locator('[class*="multiValue"]');
    await expect(multiValues).toHaveCount(0);
  });

  // ─────────────────────────────────────────────
  // 5. Standard Multi Select (native <select multiple>)
  // ─────────────────────────────────────────────
  test('Standard multi select - select a single car', async ({ page }) => {
    const carsSelect = page.locator('#cars');

    await carsSelect.selectOption({ value: 'volvo' });
    const selected = await carsSelect.evaluate(
      (el: HTMLSelectElement) => [...el.selectedOptions].map(o => o.value)
    );
    expect(selected).toContain('volvo');
  });

  test('Standard multi select - select multiple cars', async ({ page }) => {
    const carsSelect = page.locator('#cars');

    await carsSelect.selectOption(['volvo', 'audi']);
    const selected = await carsSelect.evaluate(
      (el: HTMLSelectElement) => [...el.selectedOptions].map(o => o.value)
    );
    expect(selected).toEqual(expect.arrayContaining(['volvo', 'audi']));
  });

  test('Standard multi select - verify all car options are present', async ({ page }) => {
    const carsSelect = page.locator('#cars');
    const expectedCars = ['Volvo', 'Saab', 'Opel', 'Audi'];

    for (const car of expectedCars) {
      const option = carsSelect.locator(`option:has-text("${car}")`);
      await expect(option).toBeAttached();
    }
  });

  test('Standard multi select - select all cars', async ({ page }) => {
    const carsSelect = page.locator('#cars');

    await carsSelect.selectOption(['volvo', 'saab', 'opel', 'audi']);
    const selected = await carsSelect.evaluate(
      (el: HTMLSelectElement) => [...el.selectedOptions].map(o => o.value)
    );
    expect(selected).toHaveLength(4);
  });

});