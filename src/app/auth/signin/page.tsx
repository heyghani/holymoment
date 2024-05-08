import Image from 'next/image';
import ArrowBackIosNewOutlinedIcon from '@mui/icons-material/ArrowBackIosNewOutlined';

import { Box, Button, Container, InputAdornment, Link, Stack, TextField } from '@mui/material';

interface SignInPageProps {}

const SignInPage: React.FC<SignInPageProps> = () => {
  return (
    <Box className="contentWrapper">
      <Container maxWidth="xl">
        <Stack spacing={2} className="stack">
          <Box className="content">
            <Image src={'/assets/logo2.png'} width={88} height={88} alt="logo" />
          </Box>
          <Box className="card overlay">
            <Link mb={0.5} href="/" className="linkBack">
              <ArrowBackIosNewOutlinedIcon sx={{ fontSize: '12px' }} />
              Back
            </Link>
            <h2>SignIn</h2>
            <Stack mt={4} mb={4} flexDirection="column" spacing={2}>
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
              <TextField
                placeholder="Enter Name"
                helperText="Full Name"
                variant="standard"
                color="primary"
                className="textfield"
              />
              <TextField
                placeholder="Enter Email Address"
                helperText="Email Address"
                variant="standard"
                color="primary"
                className="textfield"
              />
            </Stack>
            <p className="label">
              By registering, I agree to HW Group <Link color="primary">Terms & Conditions</Link>
            </p>
            <Button color="primary" sx={{ mt: 1.5, mb: 0.5 }} variant="contained" className="btn btnPrimary">
              Continue
            </Button>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default SignInPage;
