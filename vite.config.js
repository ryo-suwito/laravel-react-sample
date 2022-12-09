/// <reference types="vitest" />
/// <reference types="vite/client" />

import { defineConfig, splitVendorChunkPlugin, loadEnv } from 'vite'
import laravel from 'laravel-vite-plugin'
import react from '@vitejs/plugin-react'
import checker from 'vite-plugin-checker'
import path from 'path'
import sassGlobImports from 'vite-plugin-sass-glob-import';


export default defineConfig({
    plugins: [
        sassGlobImports(),
        splitVendorChunkPlugin(),
        laravel({
            input: 'resources/js/app.tsx',
            refresh: true,
            // valetTls: 'smt.test',
        }),
        react(),
        checker({
            typescript: true
        })
    ],
    resolve: {
        alias: {
            '@': path.join(__dirname, 'resources/js'),
            'ziggy': path.resolve('vendor/tightenco/ziggy/dist'),
        }
    },
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: ['./tests/setup.ts'],
        reporters: 'verbose',
        coverage: {
            reporter: ['html'],
            reportsDirectory: './coverage/vitest',
            exclude: [
                'node_modules/',
                'src/setupTests.ts',
            ],
        },
        test: {
            globals: true,
            environment: 'jsdom',
            setupFiles: ['./tests/setup.ts'],
            reporters: 'verbose',
            coverage: {
                reporter: ['html'],
                reportsDirectory: './coverage/vitest',
                exclude: [
                    'node_modules/',
                    'src/setupTests.ts',
                ],
            },
        }
    })
}
