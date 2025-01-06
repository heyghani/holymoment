'use client';
// import modules
import Image from 'next/image';
import { Box, Stack } from '@mui/material';

interface NoContentProps {
  bottomList: boolean;
  customRef: (node?: Element | null | undefined) => void;
}
const NoContentComponent = (props: NoContentProps) => {
  const { bottomList, customRef } = props;

  return (
    <Stack className="conditinalContent contentOverlayLeft" justifyContent="center" alignItems="center">
      <Image
        src={'/assets/gif/photos-not-found.gif'}
        alt="searching photos"
        height={500 / 2}
        width={500 / 2}
        unoptimized
      />
      <Box maxWidth={550} mt={2}>
        <h4>Oops! No moments found yet</h4>
        <p>
          It seems we do not have any moments together with you just yet. We will alert you once we found. Why not visit
          our outlet at the event tonight?
        </p>
      </Box>
      <div ref={customRef} style={{ height: '1px', display: bottomList ? 'none' : 'block' }} />
    </Stack>
  );
};

export default NoContentComponent;
