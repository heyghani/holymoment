'use client';
import React from 'react';
import { Card, CardContent, Typography, Box, Stack, CardHeader, useTheme } from '@mui/material';
import { BoxArrowDown, FileMagnifyingGlass, ListChecks, ScanSmiley, Sunglasses } from '@phosphor-icons/react';
import { Visibility } from '@mui/icons-material';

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

const CardComponent = ({ icon, title, content }: { icon: any; title: string; content: string }) => (
  <Card
    className="btnContent withBg"
    sx={{ maxWidth: 200, minWidth: 200, borderRadius: '10px', padding: '0px !important' }}
  >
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
  const theme = useTheme();
  const isMobile = useIsMobile('(max-width: 700px)');

  const cardContents = [
    {
      id: 1,
      icon: (
        <ScanSmiley
          size={36}
          style={{
            color: theme.palette.primary.main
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
            color: theme.palette.primary.main
          }}
        />
      ),
      title: 'Let us get to know you',
      content: 'Once your face is scanned, let our algorithms begin analyzing your face'
    },
    // {
    //   id: 3,
    //   icon: (
    //     <ListChecks
    //       size={36}
    //       style={{
    //         color: theme.palette.primary.main
    //       }}
    //     />
    //   ),
    //   title: 'Add your photo to download list',
    //   content: 'Discovered your perfect moments? Let’s add the to your download list for start downloading ;)'
    // },
    // {
    //   id: 4,
    //   icon: (
    //     <Sunglasses
    //       size={36}
    //       style={{
    //         color: theme.palette.primary.main
    //       }}
    //     />
    //   ),
    //   title: 'Purchase or claim moments',
    //   content: `It's time to decide how you want to see your moments: high-resolution or watermarked`
    // },
    {
      id: 5,
      icon: (
        <BoxArrowDown
          size={36}
          style={{
            color: theme.palette.primary.main
          }}
        />
      ),
      title: 'Get your moments',
      content: `It’s on us—relive, share, and keep your memories forever. Enjoy the magic of your nights at no cost`
    }
  ];

  return (
    <Stack flexDirection={'row'} gap={2} sx={{ mt: 2, pr: 4 }}>
      {cardContents.map(card => (
        <CardComponent key={card.id} icon={card.icon} title={card.title} content={card.content} />
      ))}
    </Stack>
  );
};

export default ResponsiveCardCarousel;
