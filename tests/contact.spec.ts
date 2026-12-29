import { test, expect, type Page } from '@playwright/test';

const json = (body: object, status = 200) => ({
  status,
  contentType: 'application/json',
  body: JSON.stringify(body),
});

async function mockAssistant(page: Page, enabled = 'Y', otp: object = { status: 'ok' }, otpStatus = 201) {
  await page.route('**/ords/jmjweb/chat/status', (r) => r.fulfill(json({ enabled })));
  await page.route('**/ords/jmjweb/chat/otp', (r) => r.fulfill(json(otp, otpStatus)));
}

test('contact page offers only the assistant', async ({ page }) => {
  await mockAssistant(page);
  await page.goto('/contact');
  await expect(page.getByTestId('aw-email-input')).toBeVisible();
  await expect(page.locator('#contact-form')).toBeHidden();
  await expect(page.getByRole('button', { name: /send a message/i })).toHaveCount(0);
});

test('a mistyped email or code does not open the form', async ({ page }) => {
  await mockAssistant(page);
  await page.route('**/ords/jmjweb/chat/sessions', (r) =>
    r.fulfill(json({ status: 'error', detail: 'invalid_code' }, 401)));
  await page.goto('/contact');
  await page.getByTestId('aw-email-input').fill('pat@example.com');
  await page.getByTestId('aw-email-submit').click();
  await page.getByTestId('aw-code-input').fill('000000');
  await page.getByTestId('aw-code-submit').click();
  await expect(page.getByTestId('aw-code-status')).toContainText('not right');
  await expect(page.locator('#contact-form')).toBeHidden();
});

test('a chat cut off by the daily limit keeps its text and adds the form', async ({ page }) => {
  await mockAssistant(page);
  await page.route('**/ords/jmjweb/chat/sessions', (r) =>
    r.fulfill(json({ status: 'ok', token: 'a'.repeat(64), greeting: 'Test greeting', remaining: 20 }, 201)));
  await page.route('**/ords/jmjweb/chat/messages', (r) =>
    r.fulfill(json({ status: 'error', detail: 'at_capacity' }, 503)));
  await page.goto('/contact');
  await page.getByTestId('aw-email-input').fill('pat@example.com');
  await page.getByTestId('aw-email-submit').click();
  await page.getByTestId('aw-code-input').fill('123456');
  await page.getByTestId('aw-code-submit').click();
  await page.getByTestId('aw-input').fill('hello');
  await page.getByTestId('aw-send').click();
  await expect(page.locator('#contact-form')).toBeVisible();
  await expect(page.getByTestId('aw-log')).toContainText('Test greeting');
  await expect(page.locator('#cf-email')).toHaveValue('pat@example.com');
});

test('contact page shows the form when the assistant is offline', async ({ page }) => {
  await mockAssistant(page, 'N');
  await page.goto('/contact');
  await expect(page.locator('#contact-form')).toBeVisible();
  await expect(page.locator('#cf-note')).toContainText('offline');
});

test('contact page moves to the form and keeps the email when the assistant is full', async ({ page }) => {
  await mockAssistant(page, 'Y', { status: 'error', detail: 'at_capacity' }, 503);
  await page.goto('/contact');
  await page.getByTestId('aw-email-input').fill('pat@example.com');
  await page.getByTestId('aw-email-submit').click();
  await expect(page.locator('#contact-form')).toBeVisible();
  await expect(page.locator('#cf-email')).toHaveValue('pat@example.com');
});

test('the assistant page offers the form when it is offline', async ({ page }) => {
  await mockAssistant(page, 'N');
  await page.goto('/assistant');
  await page.getByTestId('aw-offline').getByRole('link', { name: 'contact form' }).click();
  await expect(page.locator('#contact-form')).toBeVisible();
});

for (const step of ['otp', 'sessions']) {
  test(`an email that has used today's chats is told so (${step})`, async ({ page }) => {
    await mockAssistant(page);
    await page.route(`**/ords/jmjweb/chat/${step}`, (r) =>
      r.fulfill(json({ status: 'error', detail: 'email_limit' }, 429)));
    await page.goto('/contact');
    await page.getByTestId('aw-email-input').fill('pat@example.com');
    await page.getByTestId('aw-email-submit').click();
    if (step === 'sessions') {
      await page.getByTestId('aw-code-input').fill('123456');
      await page.getByTestId('aw-code-submit').click();
    }
    await expect(page.locator('#cf-note')).toContainText('You can chat again tomorrow');
    await expect(page.locator('#contact-form')).toBeVisible();
    await expect(page.locator('#cf-email')).toHaveValue('pat@example.com');
  });
}
