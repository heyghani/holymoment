// import modules
import Image from 'next/image';
import { Box, Container } from '@mui/material';

interface AuthLayoutPageProps {
  children: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutPageProps> = props => {
  return (
    <Container className="bgFull" maxWidth={false} sx={{ p: '0 !important' }}>
      <Box className="bgWrapper mobileHidden">
        <Image
          src={'/assets/background/register_login.jpeg'}
          alt=""
          fill
          style={{ opacity: 0.25 }}
          objectPosition="-20vw center"
          objectFit="cover"
        />
      </Box>
      {props.children}
    </Container>
  );
};

export default AuthLayout;
