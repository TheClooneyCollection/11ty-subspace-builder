import { prepareSiteFixture, buildSiteFixture } from '../fixtures/site.js';

export default function setup() {
  if (process.env.VITEST_SKIP_BUILD === '1') return;
  prepareSiteFixture();
  buildSiteFixture();
  buildSiteFixture('dev');
}
