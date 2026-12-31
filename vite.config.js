/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
  // One HTML per language: / (English) and /es/ (Spanish)
  build: {
    rollupOptions: {
      input: {
        main: path.join(dirname, 'index.html'),
        es: path.join(dirname, 'es/index.html')
      }
    }
  },
  // Listen on every network interface, so `npm run dev` / `npm run preview` can be opened
  // from other devices on the local network (phone, tablet) through this PC's IP.
  server: {
    host: true,
    port: 5173
  },
  preview: {
    host: true
  },
  // Pre-bundle test deps so Vitest browser runs don't reload mid-run.
  optimizeDeps: {
    include: ['storybook/test']
  },
  test: {
    // Console output + HTML report in tests/reports/ after every run
    reporters: ['default', './tests/reporter.js'],
    projects: [{
      extends: true,
      test: {
        name: 'unit',
        environment: 'node',
        include: ['src/**/*.test.{js,jsx}', 'scripts/**/*.test.js']
      }
    }, {
      extends: true,
      plugins: [
      // The plugin will run tests for the stories defined in your Storybook config
      // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
      storybookTest({
        configDir: path.join(dirname, '.storybook')
      })],
      test: {
        name: 'storybook',
        browser: {
          enabled: true,
          headless: true,
          provider: playwright({}),
          instances: [{
            browser: 'chromium'
          }]
        },
        setupFiles: ['.storybook/vitest.setup.js']
      }
    }]
  }
});