


// app/layout.tsx
'use client';
import * as React from 'react';
import Image from 'next/image';
import { NextAppProvider } from '@toolpad/core/nextjs';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import LinearProgress from '@mui/material/LinearProgress';
import type { Branding } from '@toolpad/core/AppProvider';
import { createTheme } from '@mui/material/styles';
import FolderIcon from '@mui/icons-material/Folder';
import DescriptionIcon from '@mui/icons-material/Description';

import VerifiedIcon from '@mui/icons-material/Verified';            // calidad
import SpeedIcon from '@mui/icons-material/Speed';                  // performance
import SecurityIcon from '@mui/icons-material/Security';            // ciberseguridad
import CloudIcon from '@mui/icons-material/Cloud';                  // nube-devsecops-cadena-de-suministro
import LanguageIcon from '@mui/icons-material/Language';            // web-movil
import PrivacyTipIcon from '@mui/icons-material/PrivacyTip';        // datos-privacidad
import SettingsSuggestIcon from '@mui/icons-material/SettingsSuggest';


const navigation = [
  {
    segment: 'chai',
    title: 'Chai y aserciones',
    icon: <VerifiedIcon />,

  },
  {
    segment: 'estandares',
    title: 'Estandares QA',
    icon: <VerifiedIcon />,
  },
  {
    segment: 'owasp',
    title: 'OWASP Top 10 – 2021',
    icon: <VerifiedIcon />,
  },
];

const BRANDING: Branding = {
  title: 'Calidad y seguridad del software',
  logo: (
    <Image
      src="https://upload.wikimedia.org/wikipedia/commons/1/15/Escudo_de_la_universidad_Mariano_G%C3%A1lvez_Guatemala.svg"        // coloca logo.svg en /public
      alt="Logo"
      width={28}
      height={28}
      priority
    />
  ),
  homeUrl: '/',              // opcional: a dónde navega al hacer clic
};

const customTheme = createTheme({

  cssVariables: {
    colorSchemeSelector: 'data-toolpad-color-scheme',
  },
  colorSchemes: {
    light: {
      palette: {
        background: {
          default: '#F9F9FE',
          paper: '#EEEEF9',
        },
      },
    },
    dark: {
      // palette: {
      //   background: {
      //     default: '#2A4364',
      //     paper: '#112E4D',
      //   },
      // },
    },
  },

});

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="en" data-toolpad-color-scheme="light" suppressHydrationWarning>
      <body>
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <React.Suspense fallback={<LinearProgress />}>
            <NextAppProvider navigation={navigation} branding={BRANDING} theme={customTheme}>
              {props.children}
            </NextAppProvider>
          </React.Suspense>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}

