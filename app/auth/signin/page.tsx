'use client';
// import modules
import { Box, Container, Link, Stack } from '@mui/material';
import { ArrowBackIosNewOutlined } from '@mui/icons-material';

// import components
import FormSignIn from '@/components/pages/auth/signin/form';

const SignInPage = () => {
  return (
    <Box className="contentWrapper">
      <Container maxWidth="xl" className="container">
        <Stack spacing={2} className="stack">
          <Box className="content mobileHidden"></Box>
          <Box className="card overlay" minHeight={500} justifyContent="space-between">
            <Stack flexDirection="column" className="header" spacing={1}>
              <Link mb={0.5} href="/" className="linkBack">
                <ArrowBackIosNewOutlined sx={{ fontSize: '12px' }} />
                <span className="mobileHidden">Back</span>
              </Link>
              <h2>Sign In</h2>
              <p className="mobileHidden">Sign in with FlyHWG account</p>
            </Stack>
            <FormSignIn />
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default SignInPage;
