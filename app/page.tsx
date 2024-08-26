// import modules
import { Box, Container, Typography } from '@mui/material';

// import components
import Swiper from '@/components/pages/landing/swiper';
import ContentLandingComponent from '@/components/pages/landing/content';
import { ENVIRONTMENT } from '@/libs/common/constant';

export default function LandingPage() {
  const isStaging = ENVIRONTMENT == 'staging';
  return (
    <Container className="bgCarousel" maxWidth={false} sx={{ p: '0 !important' }}>
      {isStaging && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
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
      <Swiper />
      <ContentLandingComponent />
    </Container>
  );
}
