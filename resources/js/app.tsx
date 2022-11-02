/// <reference types="vite/client" />

import './bootstrap.js';

import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/inertia-react';
import { InertiaProgress } from '@inertiajs/progress';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createTheme, StyledEngineProvider, ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { StrictMode } from 'react';

import '../css/app.css';
import '../css/styles.scss';

const appName = window.document.getElementsByTagName('title')[0]?.innerText || 'Laravel';

createInertiaApp({
  title: (title) => `${title} - ${appName}`,
  resolve: (name) => resolvePageComponent<any>(`./modules/${name}.tsx`, import.meta.glob('./modules/**/*.tsx')),
  setup({ el: rootElement, App, props }) {
    const root = createRoot(rootElement);

    const theme = createTheme({
      palette: {
        primary: { main: '#57849c' },
        secondary: { main: '#94bfb5' },
        success: { main: '#94bfb5' },
        info: { main: '#afc2c8' },
        error: { main: '#b16160' },
        warning: { main: '#ebb636' },
      },
      components: {
        MuiPopover: {
          defaultProps: {
            container: rootElement,
          },
        },
        MuiPopper: {
          defaultProps: {
            container: rootElement,
          },
        },
      },
    });


    root.render(
      <StrictMode>
        <StyledEngineProvider injectFirst>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <App {...props} />
          </ThemeProvider>
        </StyledEngineProvider>
      </StrictMode>
    );
  },
});

InertiaProgress.init({ color: '#4B5563' });
