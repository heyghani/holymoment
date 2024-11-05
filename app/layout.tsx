// import modules
import type { Metadata } from 'next';
import { ThemeProvider } from '@mui/material/styles';
import { Work_Sans, Hanken_Grotesk } from 'next/font/google';
import { StoreProvider } from '@/store/storeProvider';
// import context
import { StoreContextProvider } from '@/contexts/context';

// import components
import SnackbarNotification from '@/components/notification/snackbar';

// import styles
import { defaultTheme, halloweenTheme } from '@/styles/theme';
import '../styles/globals.css';
import '../styles/responsive.css';
import 'swiper/swiper-bundle.css';
import 'react-datepicker/dist/react-datepicker.css';
import '../styles/datepicker.css';
import { CssBaseline } from '@mui/material';

export const metadata: Metadata = {
  title: 'Holy Moment',
  description: 'Holy Moment V2',
  icons: {
    icon: '/assets/logo2.png'
  }
};

// define fonts
const work_sans = Work_Sans({
  subsets: ['latin'],
  variable: '--font-work-sans',
  display: 'swap'
});

const hanken_grotesk = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken-grotesk',
  display: 'swap'
});

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${work_sans.variable} ${hanken_grotesk.variable}`}>
      <body>
        <StoreProvider>
          <ThemeProvider theme={defaultTheme}>
            <CssBaseline />
            {children}
          </ThemeProvider>
          <SnackbarNotification />
        </StoreProvider>
      </body>
    </html>
  );
}
