import type { Metadata } from 'next';
import { ThemeProvider } from '@mui/material/styles';

import { Work_Sans, Hanken_Grotesk } from 'next/font/google';

import './globals.css';
import './responsive.css';
import theme from '@/_style/theme';
import { StoreContextProvider } from '@/_context/context';
// import PopUpNotification from '@/_component/Notification/PopUp/PopUp';
import SnackbarNotification from '@/_component/Notification/Snackbar/Snackbar';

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

export const metadata: Metadata = {
  title: 'Holy Moment',
  description: 'Holy Moment V2',
  icons: {
    icon: '/assets/logo2.png'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${work_sans.variable} ${hanken_grotesk.variable}`}>
      <body>
        <StoreContextProvider>
          <ThemeProvider theme={theme}>{children}</ThemeProvider>
          {/* <PopUpNotification /> */}
          <SnackbarNotification />
        </StoreContextProvider>
      </body>
    </html>
  );
}
