import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { createServer } from 'vite';

const server = await createServer({ root: 'examples/catalog', server: { host: '127.0.0.1', port: 0 } });
let browser;
try {
  await server.listen();
  browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(server.resolvedUrls.local[0]);
  const search = page.getByLabel('Search catalog');
  await search.pressSequentially('lamp');
  await page.getByText('1 result', { exact: true }).waitFor({ timeout: 3000 });
  assert.equal(await search.inputValue(), 'lamp');
  await page.getByRole('button', { name: 'Open Arc desk lamp' }).click();
  await page.getByText('Selected: lamp').waitFor();

  for (const width of [320, 375, 390, 640, 651, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    const overflow = await page.evaluate(() => {
      const root = document.documentElement;
      return root.scrollWidth - root.clientWidth;
    });
    assert.equal(overflow, 0, `Catalog overflows at ${width}px`);
  }
} finally {
  await browser?.close();
  await server.close();
}
