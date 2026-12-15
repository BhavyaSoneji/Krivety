import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';

/**
 * The generated catalogue is the single source of truth. For the browser bundle
 * we trim repeated image metadata (variant renditions are identical duplicates),
 * keeping every product, category, price, option and image URL exactly as supplied.
 */
const CATALOG_ID = '\0krivety-catalog';
const catalogFile = fileURLToPath(new URL('./ecommerce_catalog/products.json', import.meta.url));

function slimCatalog(): Plugin {
  return {
    name: 'krivety-slim-catalog',
    enforce: 'pre',
    resolveId(source) {
      const clean = source.replace(/\\/g, '/');
      if (clean.endsWith('/ecommerce_catalog/products.json') || clean.endsWith('ecommerce_catalog/products.json')) {
        return CATALOG_ID;
      }
      return null;
    },
    load(id) {
      if (id !== CATALOG_ID) return null;
      const raw = JSON.parse(fs.readFileSync(catalogFile, 'utf8'));

      const pickImage = (image: Record<string, unknown>, withRenditions: boolean) => {
        const next: Record<string, unknown> = {
          url: image.url,
          role: image.role,
          alt: image.alt,
        };
        if (withRenditions && image.renditions && typeof image.renditions === 'object') {
          const renditions: Record<string, { path: string }> = {};
          for (const key of ['large', 'medium', 'thumb']) {
            const entry = (image.renditions as Record<string, { path?: string }>)[key];
            if (entry?.path) renditions[key] = { path: entry.path };
          }
          next.renditions = renditions;
        }
        return next;
      };

      const slim = {
        ...raw,
        products: (raw.products ?? []).map((product: Record<string, any>) => ({
          ...product,
          images: (product.images ?? []).map((image: Record<string, unknown>) => pickImage(image, true)),
          variants: (product.variants ?? []).map((variant: Record<string, any>) => ({
            ...variant,
            images: (variant.images ?? []).map((image: Record<string, unknown>) => pickImage(image, false)),
          })),
        })),
      };

      return `export default ${JSON.stringify(slim)};`;
    },
  };
}

export default defineConfig({
  plugins: [slimCatalog(), react(), tailwindcss()],
  publicDir: 'ecommerce_catalog/images',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
