// import modules
import { Container } from '@mui/material';

// import components
import Swiper from '@/components/pages/landing/swiper';
import ContentLandingComponent from '@/components/pages/landing/content';

export default function LandingPage() {
  return (
    <Container className="bgCarousel" maxWidth={false} sx={{ p: '0 !important' }}>
      <Swiper />
      <ContentLandingComponent />
    </Container>
  );
}
