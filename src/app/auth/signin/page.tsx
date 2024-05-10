import Image from 'next/image';
import ArrowBackIosNewOutlinedIcon from '@mui/icons-material/ArrowBackIosNewOutlined';

import { Box, Button, Container, InputAdornment, Link, Stack, TextField } from '@mui/material';

interface SignInPageProps {}

const SignInPage: React.FC<SignInPageProps> = () => {
  return (
    <Box className="contentWrapper">
      <Container maxWidth="xl" className="container">
        <Stack spacing={2} className="stack">
          <Box className="content mobileHidden">
            {/* <Image src={'/assets/logo2.png'} width={88} height={88} alt="logo" /> */}
          </Box>
          <Box className="card overlay" minHeight={500} justifyContent="space-between">
            <Stack flexDirection="column" className="header" spacing={1}>
              <Link mb={0.5} href="/" className="linkBack">
                <ArrowBackIosNewOutlinedIcon sx={{ fontSize: '12px' }} />
                <span className="mobileHidden">Back</span>
              </Link>
              <h2>Sign In</h2>
              <p className="mobileHidden">Sign in with FlyHWG account</p>
            </Stack>
            <TextField
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Image width={16} height={16} alt="id" src={'/assets/flag.png'} />{' '}
                  </InputAdornment>
                )
              }}
              placeholder="+62xxx"
              helperText="Mobile Number"
              variant="standard"
              color="primary"
              className="textfield"
            />
            <Button
              href="/auth/otp"
              color="primary"
              sx={{ mt: 1.5, mb: 0.5 }}
              variant="contained"
              className="btn btnPrimary"
            >
              Continue
            </Button>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default SignInPage;
