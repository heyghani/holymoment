'use client';
// import modules
import { Box, Container, Stack } from '@mui/material';
import FormOTP from '@/components/pages/auth/verification/form';

const VerificationPage = () => {
  return (
    <Box className="contentWrapper">
      <Container maxWidth="xl" className="container">
        <Stack spacing={2} className="stack">
          <Box className="content mobileHidden"></Box>
          <Box className="cardComponent overlay" minHeight={500} justifyContent="space-between">
            <FormOTP />
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default VerificationPage;
