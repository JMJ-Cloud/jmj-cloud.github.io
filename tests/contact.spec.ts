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

test('contact page opens on the assistant, with the form one click away', async ({ page }) => {
  await mockAssistant(page);
  await page.goto('/contact');
  await expect(page.getByTestId('aw-email-input')).toBeVisible();
  await expect(page.locator('#contact-form')).toBeHidden();
  await page.getByRole('button', { name: 'Send a message' }).click();
  await expect(page.locator('#contact-form')).toBeVisible();
  await expect(page.getByTestId('aw-email-input')).toBeHidden();
  await page.getByRole('button', { name: 'Chat with our AI assistant' }).click();
  await expect(page.getByTestId('aw-email-input')).toBeVisible();
});

test('contact page shows the form when the assistant is offline', async ({ page }) => {
  await mockAssistant(page, 'N');
  await page.goto('/contact');
  await expect(page.locator('#contact-form')).toBeVisible();
  await expect(page.locator('#cf-note')).toContainText('offline');
  await expect(page.locator('#contact-switch')).toBeHidden();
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
