interface AuthLayoutPageProps {
  children: React.ReactNode;
}
import Image from 'next/image';
import { Box } from '@mui/material';

const AuthLayout: React.FC<AuthLayoutPageProps> = props => {
  return (
    <main className="bgFull">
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
    </main>
  );
};

export default AuthLayout;
