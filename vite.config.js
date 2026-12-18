import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
console.log('VITE CONFIG LOADED');
export default defineConfig({
    plugins: [react()],
    server: {
        proxy: {
            '/graphql': {
                target: 'https://publish-p8661-e624335.adobeaemcloud.com',
                changeOrigin: true,
                secure: true
            }
        }
    }
})