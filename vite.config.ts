import { fileURLToPath } from 'node:url';
import { readdirSync } from 'node:fs';
import { defineConfig, type UserConfig } from 'vite';

const source = (file: string) => fileURLToPath(new URL(`./src/${file}`, import.meta.url));
const componentNames = readdirSync(new URL('./src/components/', import.meta.url), { withFileTypes: true })
  .filter(entry => entry.isDirectory()).map(entry => entry.name);

export default defineConfig(({ mode }): UserConfig => {
  const browserBundle = mode === 'browser';
  const components = Object.fromEntries(componentNames.map(name => [
    `components/${name}/index`, source(`components/${name}/index.ts`),
  ]));

  return {
    // Lower standard decorators and auto-accessors before Rollup parses the source.
    esbuild: { target: 'es2022' },
    build: {
      target: 'es2022',
      emptyOutDir: !browserBundle,
      license: browserBundle ? { fileName: 'THIRD-PARTY-LICENSES.md' } : false,
      lib: {
        entry: browserBundle ? { omi: source('index.ts') } : { index: source('index.ts'), ...components },
        formats: ['es'],
        fileName: (_, name) => `${name}.js`,
      },
      rollupOptions: { external: browserBundle ? [] : /^lit(?:\/|$)/ },
    },
  };
});
