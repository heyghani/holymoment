import Image from 'next/image';
import ArrowBackIosNewOutlinedIcon from '@mui/icons-material/ArrowBackIosNewOutlined';
import { Box, Container, Link, Stack } from '@mui/material';
import FormRegister from '@/_pageComponent/register/Form';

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
            <FormRegister />
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default RegisterPage;
