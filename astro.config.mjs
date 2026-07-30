import { defineConfig } from 'astro/config';

// Static output for Hostinger. Everything lands in dist/ as plain files.
// TODO: replace with the real domain once DNS is pointed.
export default defineConfig({
  site: 'https://memonslivingtrust.com',
  output: 'static',
  build: {
    // Emit /contact/index.html rather than /contact.html so Hostinger serves
    // clean URLs without any .htaccess rewriting.
    format: 'directory',
  },
  compressHTML: true,
});
