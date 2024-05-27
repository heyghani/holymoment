// import modules
import Image from 'next/image';
import { Box, Container } from '@mui/material';

interface AuthLayoutPageProps {
  children: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutPageProps> = props => {
  return (
    <Container className="bgFull" maxWidth={false} sx={{ p: '0 !important' }}>
      {props.children}
    </Container>
  );
};

export default AuthLayout;
