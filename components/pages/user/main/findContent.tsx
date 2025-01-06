/* eslint-disable react/no-unescaped-entities */
'use client';
// import modules
import Image from 'next/image';
import { Box, Stack } from '@mui/material';

interface FindContentProps {
  bottomList: boolean;
  customRef: (node?: Element | null | undefined) => void;
}
const FindContentComponent = (props: FindContentProps) => {
  const { bottomList, customRef } = props;

  return (
    <Stack className="conditinalContent contentOverlayLeft" justifyContent="center" alignItems="center">
      <Image
        src={'/assets/gif/searching-photos.gif'}
        alt="searching photos"
        height={500 / 2}
        width={500 / 2}
        unoptimized
      />
      <Box maxWidth={550}>
        <h4>Finding for your best moment at HWG</h4>
        <p>
          Sit tight while our system analyzes your photo and learns your unique features. You're free to close this
          page, we'll alert you once we found our moment together
        </p>
      </Box>
      <div ref={customRef} style={{ height: '1px', display: bottomList ? 'none' : 'block' }} />
    </Stack>
  );
};

export default FindContentComponent;
