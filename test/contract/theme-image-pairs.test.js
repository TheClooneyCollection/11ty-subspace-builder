import { expect, it } from 'vitest';
import { parsePage } from '../helpers/parse.js';
import { sitePathExists } from '../helpers/build-once.js';

it('loads and publishes the stylesheet for an authored light/dark image pair', () => {
  const { document } = parsePage('/test/theme-image-pairs/');
  expect(document.querySelectorAll('[data-theme-image-pair] img')).toHaveLength(2);
  const stylesheet = document.querySelector(
    'head link[rel="stylesheet"][href^="/assets/css/theme-images."]',
  );
  expect(stylesheet).toBeTruthy();
  const href = stylesheet.getAttribute('href');
  expect(href).toMatch(/^\/assets\/css\/theme-images\.[a-f0-9]{10}\.css$/);
  expect(sitePathExists(href), `linked stylesheet ${href} must be published`).toBe(true);
});
