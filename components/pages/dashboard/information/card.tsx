'use client';
import React from 'react';
import { Card, CardContent, Typography, Box, Stack, CardHeader } from '@mui/material';
import { BoxArrowDown, FileMagnifyingGlass, ListChecks, ScanSmiley, Sunglasses } from '@phosphor-icons/react';

const useIsMobile = (query: string) => {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const mediaQueryList = window.matchMedia(query);
    const documentChangeHandler = () => setIsMobile(mediaQueryList.matches);

    // Initial check
    setIsMobile(mediaQueryList.matches);

    // Add listener
    mediaQueryList.addEventListener('change', documentChangeHandler);

    // Cleanup listener
    return () => {
      mediaQueryList.removeEventListener('change', documentChangeHandler);
    };
  }, [query]);

  return isMobile;
};

const menuItems = [
  { text: 'Dashboard', icon: <ScanSmiley size={24} />, path: '/dashboard' },
  { text: 'Notification', icon: <FileMagnifyingGlass size={24} />, path: '/dashboard/notification' },
  { text: 'Download Center', icon: <ListChecks size={24} />, path: '/dashboard/download' },
  { text: 'How It Works', icon: <Sunglasses size={24} />, path: '/dashboard/information' },
  { text: 'Help', icon: <BoxArrowDown size={24} />, path: '/dashboard/help' }
];

const cardContents = [
  {
    id: 1,
    icon: (
      <ScanSmiley
        size={36}
        style={{
          color: 'rgba(255, 201, 13, 1)'
        }}
      />
    ),
    title: 'Start Capturing Your Face',
    content: 'Begin by capturing your face. This allows us to recognize you and tailor your moments to you'
  },
  {
    id: 2,
    icon: (
      <FileMagnifyingGlass
        size={36}
        style={{
          color: 'rgba(255, 201, 13, 1)'
        }}
      />
    ),
    title: 'Let us get to know you',
    content: 'Once your face is scanned, let our algorithms begin analyzing your face'
  },
  {
    id: 3,
    icon: (
      <ListChecks
        size={36}
        style={{
          color: 'rgba(255, 201, 13, 1)'
        }}
      />
    ),
    title: 'Add your photo to download list',
    content: 'Discovered your perfect moments? Let’s add the to your download list for start downloading ;)'
  },
  {
    id: 4,
    icon: (
      <Sunglasses
        size={36}
        style={{
          color: 'rgba(255, 201, 13, 1)'
        }}
      />
    ),
    title: 'Purchase or claim moments',
    content: `It's time to decide how you want to see your moments: high-resolution or watermarked`
  },
  {
    id: 5,
    icon: (
      <BoxArrowDown
        size={36}
        style={{
          color: 'rgba(255, 201, 13, 1)'
        }}
      />
    ),
    title: 'Enjoy your moment',
    content: `You can now download your photo. You can always go to download center to redownload`
  }
];

const CardComponent = ({ icon, title, content }: { icon: any; title: string; content: string }) => (
  <Card sx={{ minWidth: 180, maxWidth: 185, borderRadius: '10px' }}>
    <CardHeader avatar={icon} />
    <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <Typography variant="h5" component="div" sx={{ fontSize: '18px!important' }}>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ fontSize: '16px!important' }}>
        {content}
      </Typography>
    </CardContent>
  </Card>
);

const ResponsiveCardCarousel = () => {
  const isMobile = useIsMobile('(max-width: 700px)');

  return (
    <Box sx={{ flexGrow: 1, p: 2 }}>
      {isMobile ? (
        <Box
          sx={{
            display: 'flex',
            overflowX: 'auto',
            '&::-webkit-scrollbar': { display: 'none' },
            '-ms-overflow-style': 'none',
            'scrollbar-width': 'none'
          }}
        >
          {cardContents.map(card => (
            <Box key={card.id} sx={{ flex: '0 0 auto', pr: 2 }}>
              <CardComponent icon={card.icon} title={card.title} content={card.content} />
            </Box>
          ))}
        </Box>
      ) : (
        <Stack direction={'row'} gap={'20px'}>
          {cardContents.map(card => (
            <CardComponent icon={card.icon} title={card.title} content={card.content} key={card.id} />
          ))}
        </Stack>
      )}
    </Box>
  );
};

export default ResponsiveCardCarousel;
