import { test, expect, type Page } from '@playwright/test';

async function structuredData(page: Page) {
  const text = await page.locator('script[type="application/ld+json"]').textContent();
  return JSON.parse(text ?? '')['@graph'] as Record<string, any>[];
}

const SERVICES = [
  ['apex-ai-assistant', 'Can you add an AI chat assistant to an Oracle APEX app?'],
  ['oracle-data-cleanup', 'Can AI clean up the data in our Oracle ERP?'],
  ['claude-code-for-oracle', 'Can Claude Code work with Oracle EBS, PL/SQL and APEX?'],
  ['mcp-for-oracle-ebs', 'How do we connect Claude or ChatGPT to Oracle E-Business Suite safely?'],
];

for (const [slug, question] of SERVICES) {
  test(`${slug} answers its question and offers contact`, async ({ page }) => {
    await page.goto(`/ai-for-oracle/${slug}`);
    await expect(page.getByRole('heading', { level: 1, name: question })).toBeVisible();
    await expect(page.locator('.post-answer')).toBeVisible();
    await expect(page.getByRole('main').getByRole('link', { name: 'Talk to Us' })).toBeVisible();
    expect((await structuredData(page)).map((node) => node['@type'])).toContain('Service');
  });
}

test('AI for Oracle is in the navigation and links to every service', async ({ page }) => {
  await page.goto('/');
  await page.locator('.nav-desktop').getByRole('link', { name: 'AI for Oracle' }).click();
  await expect(page.locator('.ai-card')).toHaveCount(SERVICES.length);
});

test('desktop navigation fits on one line at its narrowest width', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto('/');
  const heights = await page
    .locator('.nav-desktop .nav-link, .nav-desktop .nav-action')
    .evaluateAll((links) => links.map((link) => link.clientHeight));
  // A label that wraps to a second line is taller than 45px
  expect(Math.max(...heights)).toBeLessThan(45);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test('Services menu opens, and closes on Escape and outside clicks', async ({ page }) => {
  await page.goto('/');
  const services = page.locator('.nav-group summary');
  const expertise = page.locator('.nav-desktop').getByRole('link', { name: 'Expertise' });
  await services.click();
  await expect(expertise).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(expertise).toBeHidden();
  await expect(services).toBeFocused();
  await services.click();
  await page.locator('.hero-title').click();
  await expect(expertise).toBeHidden();
});

test('mobile menu lists the service pages and the contact button', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.locator('.menu-toggle').click();
  const menu = page.locator('#mobile-nav');
  await expect(menu.getByRole('link', { name: 'Software Factory' })).toBeVisible();
  await menu.getByRole('link', { name: 'Talk to Us' }).click();
  await expect(page).toHaveURL(/\/contact/);
});

test('article names its author and ends with a matching contact prompt', async ({ page }) => {
  await page.goto('/blog/talk-to-your-erp-oic-gen3-mcp-servers');
  await expect(page.locator('.author-bio')).toContainText('Matt Paine');
  await expect(
    page.locator('.contact-prompt').getByRole('link', { name: 'Secure AI access to EBS' })
  ).toBeVisible();
  const article = (await structuredData(page)).find((node) => node['@type'] === 'BlogPosting');
  expect(article?.author[0].name).toBe('Matt Paine');
});

test('case study ends with a contact prompt', async ({ page }) => {
  await page.goto('/projects/workday-worker-integration');
  await expect(page.locator('.contact-prompt').getByRole('link', { name: 'Talk to Us' })).toBeVisible();
});

test('sending the contact form records a lead without personal details', async ({ page }) => {
  await page.route('**/ords/jmjweb/contact/inquiries', (route) =>
    route.fulfill({ status: 201, contentType: 'application/json', body: '{"status":"ok"}' })
  );
  // The form appears only when the assistant is unavailable
  await page.route('**/ords/jmjweb/chat/status', (route) =>
    route.fulfill({ contentType: 'application/json', body: '{"enabled":"N"}' })
  );
  await page.goto('/contact');
  await expect(page.locator('#contact-form')).toBeVisible();
  await page.evaluate(() => {
    (window as any).events = [];
    (window as any).gtag = (...args: unknown[]) => (window as any).events.push(args);
  });
  const form = page.locator('#contact-form');
  await form.getByLabel('Name').fill('Pat Test');
  await form.getByLabel('Work email').fill('pat@example.com');
  await form.getByLabel('How can we help?').fill('Test message');
  await page.getByRole('button', { name: 'Send Message' }).click();
  await expect(page.locator('#cf-success')).toBeVisible();
  expect(await page.evaluate(() => (window as any).events)).toEqual([
    ['event', 'generate_lead', { lead_source: 'contact_form' }],
  ]);
});
