'use client';
// import modules
import React from 'react';
import Image from 'next/image';
import { Box, Button, Link, Stack } from '@mui/material';
import { ArrowForward, ArrowBackIosNewOutlined } from '@mui/icons-material';

// import component
import FormSignUp from '@/components/pages/auth/signup/form';

export const ContentSignUpComponent = () => {
  const [checked, setChecked] = React.useState(true);

  const handleChange = () => {
    setChecked(false);
  };
  return (
    <Box className={checked ? 'backdrop' : 'mobileHidden'}>
      <Box className="content">
        <Image src={'/assets/logo2.png'} width={88} height={88} alt="logo" />
        <h2>Registering an account on Holymoment grants you access to FlyHWG apps.</h2>
        <p>
          Experience seamless connectivity between Holymoment and FlyHWG apps with Single Sign-On. Register once on
          Holymoment to access both platforms effortlessly, ensuring a unified user experience.
        </p>
        <Button
          color="primary"
          endIcon={<ArrowForward />}
          variant="contained"
          className="btn btnPrimary btnIcon desktopHidden"
          onClick={handleChange}
        >
          Register
        </Button>
      </Box>
    </Box>
  );
};

export const WrapperSignUpComponent = () => {
  return (
    <Box className="card overlay">
      <Stack flexDirection="column" className="header" spacing={1}>
        <Link mb={0.5} href="/" className="linkBack">
          <ArrowBackIosNewOutlined sx={{ fontSize: '12px' }} />
          <span className="mobileHidden">Back</span>
        </Link>
        <h2>Register</h2>
      </Stack>
      <FormSignUp />
    </Box>
  );
};
