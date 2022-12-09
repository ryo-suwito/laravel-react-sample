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
import { PageProps } from '@inertiajs/inertia';
import { Toaster } from 'react-hot-toast';

// Translations
import i18n from "i18next"
import English from '../../resources/lang/en/translations.json'
const resources = {
  en: { translation: English },
}
i18n.init({
  resources,
  lng: globalThis?.document?.documentElement?.getAttribute('lang') ?? 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false // react already safes from xss
  },
})

// ChartJS
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

import DefaultLayout from './layouts/DefaultLayout';

const appName = window.document.getElementsByTagName('title')[0]?.innerText || 'SMT';

interface BackendInertiaProps extends PageProps {
  color_themes?: Record<string, string>,
}

InertiaProgress.init({
  delay: 0,
  color: 'var(--color-warning)', //'#4B5563',
  includeCSS: true,
  showSpinner: false,
});

createInertiaApp({
  title: (title) => `${title} - ${appName}`,
  resolve: (name) => resolvePageComponent<any>(
    `./modules/${name}.tsx`,
    import.meta.glob('./modules/**/*.tsx')
    ).then(module => {
    const page = module.default;

    if (page.layout === undefined) {
      page.layout = (InertiaPage) => {
        return (
          <DefaultLayout {...InertiaPage.props}>
            {InertiaPage}
          </DefaultLayout>
        )
      }
    }
    return page
  }),
  setup({ el: rootElement, App, props }) {
    const root = createRoot(rootElement);
    const _props: BackendInertiaProps = props.initialPage.props

    const theme = createTheme({
      breakpoints: {
        values: { // follow tailwind breakpoints
          xs: 0,
          sm: 640,
          md: 768,
          lg: 1024,
          xl: 1280,
        },
      },
      palette: {
        primary: { main: _props.color_themes?.primary ?? '#57849c' },
        secondary: { main: _props.color_themes?.secondary ?? '#94bfb5' },
        success: { main: _props.color_themes?.success ?? '#94bfb5' },
        info: { main: _props.color_themes?.info ?? '#afc2c8' },
        error: { main: _props.color_themes?.error ?? '#b16160' },
        warning: { main: _props.color_themes?.warning ?? '#ebb636' },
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
            <Toaster position="bottom-right" />
          </ThemeProvider>
        </StyledEngineProvider>
      </StrictMode>
    );
  },
});
