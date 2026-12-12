import { defineConfig } from '@neon/config/v1';

export default defineConfig({
  auth: true,
  preview: {
    realtime: true,
  },
  functions: {
    forms: {
      name: 'ORIGIN Forms API',
      source: 'functions/forms/index.ts',
    },
    ideas: {
      name: 'ORIGIN Idea Box AI',
      source: 'functions/ideas/index.ts',
    },
  },
});
