'use client';

// import modules
import Image from 'next/image';
import { Box, Container, Grid } from '@mui/material';

// import components
import FormLoginPhotographer from '@/components/pages/auth/photographer/form';
import NoMobileComponent from '@/components/pages/photographer/main/noMobile';

const SignInPhotographerPage = () => {
  return (
    <Container className="bgDashboard" maxWidth={false} sx={{ p: '0 !important' }}>
      <Box className="contentWrapper" sx={{ display: { xs: 'none', sm: 'flex' } }}>
        <Grid container sx={{ width: '100%', height: '100vh' }}>
          <Grid
            item
            xs={0}
            sm={0}
            md={7}
            sx={{
              background:
                'linear-gradient(to bottom, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.5) 50%,rgba(0, 0, 0, 0.8) 100%), url(/assets/background/login-photographer.jpeg) no-repeat center center fixed',
              backgroundSize: 'cover',
              display: { xs: 'none', sm: 'none', md: 'flex' },
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <Image src={'/assets/logo.png'} alt={''} height={38} width={233} />
          </Grid>
          <Grid
            item
            xs={12}
            sm={12}
            md={5}
            sx={{
              background: 'black',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: {
                xs: 4,
                sm: 6,
                md: 8,
                lg: 12
              }
            }}
          >
            <Box
              component={'img'}
              src={'/assets/logo.png'}
              alt={''}
              height={38}
              width={233}
              sx={{ display: { xs: 'block', sm: 'block', md: 'none', alignSelf: 'center' } }}
            />

            <FormLoginPhotographer />
          </Grid>
        </Grid>
      </Box>

      <NoMobileComponent />
    </Container>
  );
};

export default SignInPhotographerPage;
