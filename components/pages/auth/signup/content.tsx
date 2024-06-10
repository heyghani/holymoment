'use client';
// import modules
import React from 'react';
import Image from 'next/image';
import { Box, Button, ButtonBase, Link, Stack } from '@mui/material';
import { ArrowForward, ArrowBackIosNewOutlined } from '@mui/icons-material';

// import component
import FormSignUp from '@/components/pages/auth/signup/form';
import { useRouter } from 'next/navigation';

export const ContentSignUpComponent = () => {
  const [checked, setChecked] = React.useState(true);

  const handleChange = () => {
    setChecked(false);
  };

  return (
    <Box className={checked ? 'backdrop' : 'mobileHidden'}>
      <Box className="content">
        <Image src={'/assets/logo2.png'} width={88} height={88} alt="logo" />
        <h2>Registering an account on Holymoment grants you access to Holywings apps apps.</h2>
        <p>
          Experience seamless connectivity between Holymoment and Holywings apps apps with Single Sign-On. Register once
          on Holymoment to access both platforms effortlessly, ensuring a unified user experience.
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
  const router = useRouter();

  return (
    <Box className="cardComponent overlay">
      <Stack flexDirection="column" className="header" spacing={1}>
        <Link className="linkBack" onClick={() => router.back()} mb={0.5}>
          <ArrowBackIosNewOutlined sx={{ fontSize: '12px' }} />
          <span className="mobileHidden">Back</span>
        </Link>
        <h2>Register</h2>
      </Stack>
      <FormSignUp />
    </Box>
  );
};
