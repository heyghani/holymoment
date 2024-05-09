interface FaceLayoutPageProps {
  children: React.ReactNode;
}
import Image from 'next/image';
import { Box } from '@mui/material';

const FaceLayout: React.FC<FaceLayoutPageProps> = props => {
  return <div>{props.children}</div>;
};

export default FaceLayout;
