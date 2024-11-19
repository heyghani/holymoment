// import modules
import GoogleReCaptchaWrapper from '@/components/layouts/GoogleRecaptchaWrapper';
import { Container } from '@mui/material';

interface AuthLayoutPageProps {
  children: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutPageProps> = props => {
  return (
    <Container className="bgFull" maxWidth={false} sx={{ p: '0 !important' }}>
      <GoogleReCaptchaWrapper>{props.children}</GoogleReCaptchaWrapper>
    </Container>
  );
};

export default AuthLayout;
