import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        onlyExplicitManualChunks: true,
        manualChunks(id) {
          if (/\/node_modules\/(?:react|react-dom|react-router(?:-dom)?|scheduler|@remix-run\/router)\//.test(id)) return 'react-vendor'
          if (id.includes('/node_modules/katex/')) return 'formulas'
          if (/\/src\/data\/physics\/(notebook|challenges)/.test(id)) return 'physics-notes'
          if (id.endsWith('/data/reasoning.ts') || id.endsWith('/data/graphs.ts')) return 'reasoning'
          if (id.endsWith('Essentials.ts')) return 'essentials'
          if (id.includes('/src/data/lessonPairs') || id.endsWith('/additionalPairs.ts')) return 'lesson-pairs'
          if (id.includes('/src/data/history/pairs')) return 'history-pairs'
          if (id.includes('/src/data/workshops')) return 'workshops'
          if (id.includes('/src/data/physics/inquiry')) return 'physics-inquiry'
          if (/\/src\/data\/history\/(math|physics|chemistry)\.ts$/.test(id)) return 'history-stories'
          if (id.includes('/src/data/projects')) return 'projects'
          if (id.includes('/src/data/chemistry/atlas')) return 'chemistry-atlas'
          if (id.includes('/src/data/chemistry/reasoning')) return 'chemistry-reasoning'
          if (/\/src\/data\/math\/(notes|puzzles)/.test(id)) return 'math-notes'
          if (id.includes('/src/data/math/review')) return 'math-review'
          if (id.includes('/src/data/diagnosis')) return 'diagnosis'
          const subject = id.match(/\/src\/data\/(math|physics|chemistry)\//)?.[1]
          if (subject) return subject + '-curriculum'
        },
      },
    },
  },
  test: {
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
})
