// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://joel-murphy.co.uk',

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()],

  build: {
    format: 'file'
  },
  redirects: {
    '/tutorials/how-to-avoid-scope-creep-in-it-projects.html': '/blog/how-to-avoid-scope-creep-in-it-projects/',
    '/tutorials/how-to-create-docker-containers-for-windows.html': '/blog/how-to-create-docker-containers-for-windows/',
    '/tutorials/how-to-create-multiple-environments-for-github-pages.html': '/blog/how-to-create-multiple-environments-for-github-pages/',
    '/tutorials/how-to-get-started-with-software-development.html': '/blog/how-to-get-started-with-software-development/',
    '/tutorials/how-to-install-mssql-drivers-on-windows-apache-php.html': '/blog/how-to-install-mssql-drivers-on-windows-apache-php/',
    '/tutorials/how-to-make-a-website-load-faster-in-2019.html': '/blog/how-to-make-a-website-load-faster-in-2019/',
    '/tutorials/': '/blog/'
  }
});