// import modules
import Image from 'next/image';
import { Box, Container, Typography } from '@mui/material';
import { ENVIRONTMENT } from '@/libs/common/constant';
import GoogleReCaptchaWrapper from '@/components/layouts/GoogleRecaptchaWrapper';
interface AuthLayoutPageProps {
  children: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutPageProps> = props => {
  const isStaging = ENVIRONTMENT == 'staging';
  return (
    <Container className="bgFull" maxWidth={false} sx={{ p: '0 !important' }}>
      {isStaging && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            width: '100%',
            height: 'auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            backgroundColor: 'rgb(255 0 0)',
            zIndex: 99,
            padding: '4px'
          }}
        >
          <Box
            sx={{
              display: 'inline-block',
              whiteSpace: 'nowrap',
              animation: 'marquee 30s linear infinite',
              '@keyframes marquee': {
                '0%': {
                  transform: 'translateX(100%)'
                },
                '100%': {
                  transform: 'translateX(-100%)'
                }
              }
            }}
          >
            <Typography variant="h6" sx={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
              Attention: You are in the HolyMoment development staging environment. For live use, please visit: Customer
              Portal: <a href="https://new.holymoment.hwgroup.id">https://new.holymoment.hwgroup.id</a> Photographer
              Portal:
              <a href="https://new.holymoment.hwgroup.id/auth/photographer">
                https://new.holymoment.hwgroup.id/auth/photographer
              </a>{' '}
              Thank you.
            </Typography>
          </Box>
        </Box>
      )}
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
      <GoogleReCaptchaWrapper>{props.children}</GoogleReCaptchaWrapper>
    </Container>
  );
};

export default AuthLayout;
