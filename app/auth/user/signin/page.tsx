'use client';
// import modules
import { Box, ButtonBase, Container, Link, Stack } from '@mui/material';
import { ArrowBackIosNewOutlined } from '@mui/icons-material';

// import components
import FormSignIn from '@/components/pages/auth/signin/form';

import { useRouter } from 'next/navigation';

const SignInPage = () => {
  const router = useRouter();

  return (
    <Box className="contentWrapper">
      <Container maxWidth="xl" className="container">
        <Stack spacing={2} className="stack">
          <Box className="content mobileHidden"></Box>
          <Box className="cardComponent overlay" minHeight={500} justifyContent="space-between">
            <Stack flexDirection="column" className="header" spacing={1}>
              <Link className="linkBack" onClick={() => router.back()} mb={0.5}>
                <ArrowBackIosNewOutlined sx={{ fontSize: '12px' }} />
                <span className="mobileHidden">Back</span>
              </Link>
              <h2>Sign In</h2>
              <p className="mobileHidden">Sign in with Holywings apps account</p>
            </Stack>
            <FormSignIn />
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default SignInPage;
