import { defineConfig, envField } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  env: {
    schema: {
      PUBLIC_LOGIN_ENABLED: envField.boolean({
        context: 'client',
        access: 'public',
        default: false,
      }),
    },
  },
  vite: { plugins: [tailwindcss()] },
});
