// import modules
import { Container } from '@mui/material';

// import components
import Swiper from '@/components/pages/onboarding/swiper';
import ContentTokenComponent from '@/components/pages/onboarding/content';
import { Suspense } from 'react';

export default function TokenPage() {
  return (
    <Container className="bgCarousel" maxWidth={false} sx={{ p: '0 !important' }}>
      <Swiper />
      <Suspense>
        <ContentTokenComponent />
      </Suspense>
    </Container>
  );
}
