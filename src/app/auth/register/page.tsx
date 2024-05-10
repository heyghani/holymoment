import Image from 'next/image';
import ArrowBackIosNewOutlinedIcon from '@mui/icons-material/ArrowBackIosNewOutlined';

import { Box, Button, Container, InputAdornment, Link, Stack, TextField } from '@mui/material';

interface RegisterPageProps {}

const RegisterPage: React.FC<RegisterPageProps> = () => {
  return (
    <Box className="contentWrapper">
      <Container maxWidth="xl" className="container">
        <Stack spacing={2} className="stack">
          <Box className="content mobileHidden">
            <Image src={'/assets/logo2.png'} width={88} height={88} alt="logo" />
            <h2>Registering an account on Holymoment grants you access to FlyHWG apps.</h2>
            <p>
              Experience seamless connectivity between Holymoment and FlyHWG apps with Single Sign-On. Register once on
              Holymoment to access both platforms effortlessly, ensuring a unified user experience.
            </p>
          </Box>
          <Box className="card overlay">
            <Stack flexDirection="column" className="header" spacing={1}>
              <Link mb={0.5} href="/" className="linkBack">
                <ArrowBackIosNewOutlinedIcon sx={{ fontSize: '12px' }} />
                <span className="mobileHidden">Back</span>
              </Link>
              <h2>Register</h2>
            </Stack>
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

export default RegisterPage;
