import { test, expect } from '@playwright/test';

test.setTimeout(120000);

test('Promote & Detain flow', async ({ page }) => {
  await page.goto('https://smtnetkampuss.netcampus.in/', { waitUntil: 'networkidle' });

  // login
  await page.getByRole('textbox', { name: 'Username' }).fill('admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('netkampus@2025');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForLoadState('networkidle');

  // click the Student Manager anchor (anchor-level click expands the submenu reliably)
  const studentMenuAnchor = page.locator('a:has-text("Student Manager")').first();
  await studentMenuAnchor.waitFor({ state: 'visible', timeout: 15000 });
  await studentMenuAnchor.click().catch(async () => { await studentMenuAnchor.click({ force: true }); });

  // tolerant selector for Promote & Detain (href or visible text)
  const promoteLink = page.locator('a[href*="/student/promote"], a:has-text("Promote & Detain"), a:has-text("Promote &")').first();

  // wait until it's present in DOM, then try to make it visible and click
  await promoteLink.waitFor({ state: 'attached', timeout: 15000 });
  await promoteLink.scrollIntoViewIfNeeded().catch(()=>{});
  // if not visible within short time, still attempt a forced click
  const visible = await promoteLink.isVisible().catch(()=>false);
  if (visible) {
    await promoteLink.click().catch(async () => { await promoteLink.click({ force: true }); });
  } else {
    // try toggling the menu again then force-click
    await studentMenuAnchor.click().catch(()=>{});
    await promoteLink.click({ force: true }).catch(()=>{});
  }

  // wait for Promote page to load and interact with selects
  await page.waitForSelector('#course_id', { state: 'visible', timeout: 15000 });
  await page.locator('#course_id').selectOption('1');
  await page.locator('#semester_id').selectOption('2');
  await page.locator('#to_ay_id').selectOption('2');
  await page.locator('#to_course_id').selectOption('1');
  await page.locator('#to_semester_id').selectOption('3');
  await page.locator('#to_division_id').selectOption('A');

  // show students and perform selection + submit
  await page.locator("//input[@value='Show Student']").click();
  await page.locator('//tbody/tr[1]/td[1]/label[1]/span[1]').click().catch(()=>{});
  await page.locator('//tbody/tr[2]/td[1]/label[1]/span[1]').click().catch(()=>{});
  await page.locator("//button[@id='btnSubmit']").click();

  // optional verification
  await page.waitForLoadState('networkidle');
});