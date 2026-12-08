import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      {
        name: 'copy-pure-static-site',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const rootDir = path.resolve(__dirname);
          const distDir = path.resolve(rootDir, 'dist');
          fs.rmSync(distDir, { recursive: true, force: true });
          fs.mkdirSync(distDir, { recursive: true });

          // Preserve pure static HTML + relative assets without hashed bundles
          // so dist/ mirrors the root static site identically.
          const filesToCopy = ['index.html', 'favicon.svg', 'README.md'];
          for (const file of filesToCopy) {
            const srcFile = path.join(rootDir, file);
            if (fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, path.join(distDir, file));
            }
          }

          const srcAssets = path.join(rootDir, 'assets');
          const distAssets = path.join(distDir, 'assets');
          if (fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }

          const srcMediaAssets = path.join(rootDir, 'src/assets');
          const distMediaAssets = path.join(distDir, 'src/assets');
          if (fs.existsSync(srcMediaAssets)) {
            fs.cpSync(srcMediaAssets, distMediaAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
