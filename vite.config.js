import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import contactHandler from './api/contact.js'

function contactApiPlugin() {
  return {
    name: 'portfolio-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (request, response) => {
        try {
          await contactHandler(request, response)
        } catch (error) {
          response.statusCode = 500
          response.setHeader('Content-Type', 'application/json')
          response.end(JSON.stringify({
            message: error?.message || 'The message could not be sent right now.',
          }))
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''))

  return {
    plugins: [contactApiPlugin(), react(), tailwindcss()],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('@react-three') || id.includes('/three/')) {
              return 'three-runtime'
            }

            if (id.includes('motion')) {
              return 'motion-runtime'
            }
          },
        },
      },
    },
  }
})
