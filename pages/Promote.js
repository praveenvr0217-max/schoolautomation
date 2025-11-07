class Promote {
  constructor(page) {
    this.page = page;
    this.studentMenu = page.locator('a:has-text("Student Manager")').first();
    this.promoteLink = page.locator('a[href*="/student/promote"], a:has-text("Promote & Detain")').first();
    this.course = page.locator('#course_id');
    this.semester = page.locator('#semester_id');
    this.toAy = page.locator('#to_ay_id');
    this.showBtn = page.locator("input[value='Show Student'], button:has-text('Show Student')");
    this.firstCheckbox = page.locator('tbody tr').first().locator('input[type="checkbox"]');
    this.submit = page.locator('#btnSubmit');
  }

  async open() {
    await this.page.waitForLoadState('networkidle');
    await this.studentMenu.waitFor({ state: 'visible', timeout: 15000 });
    await this.studentMenu.click().catch(()=>this.studentMenu.click({ force: true }));
    await this.promoteLink.waitFor({ state: 'attached', timeout: 10000 });
    await this.promoteLink.click().catch(()=>this.promoteLink.click({ force: true }));
    await this.page.waitForLoadState('networkidle');
  }

  async promote({ course, semester, toAy } = {}) {
    if (course) await this.course.selectOption(String(course)).catch(()=>{});
    if (semester) await this.semester.selectOption(String(semester)).catch(()=>{});
    if (toAy) await this.toAy.selectOption(String(toAy)).catch(()=>{});
    await this.showBtn.click().catch(()=>{});
    await this.firstCheckbox.waitFor({ state: 'visible', timeout: 5000 }).catch(()=>null);
    if (await this.firstCheckbox.count()) await this.firstCheckbox.click().catch(()=>this.firstCheckbox.click({ force: true }));
    await this.submit.click().catch(()=>this.submit.click({ force: true }));
  }
}

module.exports = { Promote };