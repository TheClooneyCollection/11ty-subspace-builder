import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import yaml from 'js-yaml';

const root = fileURLToPath(new URL('../../', import.meta.url));
export const fixtureRoot = path.join(root, '.cache/test-fixture');
export const fixturePath = (...parts) => path.join(fixtureRoot, ...parts);
export const fixtureOutput = (mode = 'prod') => fixturePath(mode === 'dev' ? '_site-dev' : '_site');

// Contract/snapshot/browser tests own their content. A downstream site's posts,
// sample opt-out and series preferences must not change these test scenarios.
export function prepareSiteFixture() {
  fs.rmSync(fixtureRoot, { recursive: true, force: true });
  fs.mkdirSync(fixtureRoot, { recursive: true });
  for (const name of ['eleventy.config.js', 'package.json', '.eleventyignore', '.gitignore',
    'lib', '_includes', 'src', '_data', 'assets', 'scripts']) {
    fs.cpSync(path.join(root, name), fixturePath(name), { recursive: true,
      filter: (source) => !source.startsWith(path.join(root, 'assets/og')) &&
        !['_data/ogImages.json', '_data/ogGallery.json'].some(file => source === path.join(root, file)),
    });
  }
  fs.symlinkSync(fs.realpathSync(path.join(root, 'node_modules')), fixturePath('node_modules'), 'dir');
  // Reuse the shipped sample content and its directory data, excluding personal content.
  for (const collection of ['posts', 'notes', 'timeline']) {
    fs.mkdirSync(fixturePath(collection), { recursive: true });
    for (const entry of fs.readdirSync(path.join(root, collection), { withFileTypes: true })) {
      if (entry.name === 'samples' || (entry.isFile() && /\.(json|11tydata\.js)$/.test(entry.name))) {
        fs.cpSync(path.join(root, collection, entry.name), fixturePath(collection, entry.name), { recursive: true });
      }
    }
  }
  for (const name of ['series.yaml', 'timeline.yaml']) {
    fs.copyFileSync(path.join(root, 'test/fixtures/site-data', name), fixturePath('_data', name));
  }
  const site = yaml.load(fs.readFileSync(fixturePath('_data/site.yaml'), 'utf8'));
  site.sampleContent = true;
  site.home = { ...site.home, target: 'blog' };
  site.series = { ...site.series, defaultSort: 'curated' };
  fs.writeFileSync(fixturePath('_data/site.yaml'), yaml.dump(site));
  // Reuse remote embed cache when available, without sharing writable build output.
  const cache = path.join(root, '.cache');
  for (const name of fs.readdirSync(cache)) {
    if (!name.startsWith('eleventy-fetch-')) continue;
    fs.mkdirSync(fixturePath('.cache'), { recursive: true });
    fs.cpSync(path.join(cache, name), fixturePath('.cache', name), { recursive: true });
  }
}

export function buildSiteFixture(mode = 'prod') {
  const environment = mode === 'dev' ? 'development' : 'production';
  const result = spawnSync(process.execPath,
    [fixturePath('node_modules/@11ty/eleventy/cmd.cjs'), `--output=${fixtureOutput(mode)}`, '--quiet'],
    { cwd: fixtureRoot, env: { ...process.env, ELEVENTY_ENV: environment }, stdio: 'inherit' });
  if (result.status !== 0) throw new Error(`Fixture ${environment} build failed: ${result.error || result.status}`);
}
