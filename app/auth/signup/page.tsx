'use client';
// import modules
import React from 'react';
import { Box, Container, Stack } from '@mui/material';

// import modules
import { ContentSignUpComponent, WrapperSignUpComponent } from '@/components/pages/auth/signup/content';

const SignUpPage = () => {
  return (
    <Box className="contentWrapper">
      <Container maxWidth="xl" className="container">
        <Stack spacing={2} className="stack">
          <ContentSignUpComponent />
          <WrapperSignUpComponent />
        </Stack>
      </Container>
    </Box>
  );
};

export default SignUpPage;
