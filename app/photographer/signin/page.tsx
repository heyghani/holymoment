'use client';

import FormLoginPhotographer from '@/components/pages/photographer/form';
import { Box, Container, Grid } from '@mui/material';
import Image from 'next/image';

const SignInPhotographerPage = () => {
  return (
    <Box className="contentWrapper">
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
          p={10}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}
        >
          <h2>Login</h2>
          <FormLoginPhotographer />
        </Grid>
      </Grid>
    </Box>
  );
};

export default SignInPhotographerPage;
