'use client';

import { Box, Container, Stack } from '@mui/material';
import FormOTP from '@/_pageComponent/otp/Form';

interface OtpPageProps {}

const OtpPage: React.FC<OtpPageProps> = () => {
  return (
    <Box className="contentWrapper">
      <Container maxWidth="xl" className="container">
        <Stack spacing={2} className="stack">
          <Box className="card overlay" minHeight={500} justifyContent="space-between">
            <FormOTP />
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default OtpPage;
