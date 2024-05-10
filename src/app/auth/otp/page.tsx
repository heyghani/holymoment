'use client';

import Image from 'next/image';
import ArrowBackIosNewOutlinedIcon from '@mui/icons-material/ArrowBackIosNewOutlined';

import OtpInput from 'react-otp-input';

import { Box, Button, Container, InputAdornment, Link, Stack, TextField } from '@mui/material';
import { useState } from 'react';

interface OtpPageProps {}

const OtpPage: React.FC<OtpPageProps> = () => {
  const [otp, setOtp] = useState('');

  return (
    <Box className="contentWrapper">
      <Container maxWidth="xl" className="container">
        <Stack spacing={2} className="stack">
          <Box className="content mobileHidden">
            {/* <Image src={'/assets/logo2.png'} width={88} height={88} alt="logo" /> */}
          </Box>
          <Box className="card overlay" minHeight={500} justifyContent="space-between">
            <Box>
              <Stack flexDirection="column" className="header" spacing={1}>
                <Link mb={0.5} href="/" className="linkBack">
                  <ArrowBackIosNewOutlinedIcon sx={{ fontSize: '12px' }} />
                  <span className="mobileHidden">Back</span>
                </Link>
                <h2>OTP Verification</h2>
              </Stack>
              <p>Please enter the 4 digit OTP we sent tomyour Whatsapp +6281234567890</p>
            </Box>
            <Box className="otpWrapper">
              <OtpInput
                value={otp}
                onChange={setOtp}
                numInputs={4}
                inputType={'tel'}
                renderInput={props => <input {...props} />}
              />
            </Box>
            <Box>
              <Button
                href="/facescan"
                color="primary"
                sx={{ mt: 1.5, mb: 3 }}
                variant="contained"
                className="btn btnPrimary"
              >
                Continue
              </Button>
              <p className="label">
                Didn’t get your code? <Link color="primary">Resend in 00:15</Link>
              </p>
            </Box>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default OtpPage;
