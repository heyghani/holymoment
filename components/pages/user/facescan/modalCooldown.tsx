'use client';

import React from 'react';
import { Box, Button, Dialog, DialogContent, Stack, Typography } from '@mui/material';

interface ModalCooldownProps {
  open: boolean;
  onSubmit: () => void;
}

const ModalCooldown = (props: ModalCooldownProps) => {
  const { open, onSubmit } = props;

  return (
    <React.Fragment>
      <Dialog
        open={open}
        maxWidth={'sm'}
        className={'modalRetake'}
        fullWidth
        PaperProps={{
          sx: {
            position: 'relative',
            background: '#0A0A0A',
            borderRadius: '12px',
            border: '1px solid #FFFFFF12',
            padding: '58px 18px 18px 18px',
            overflow: 'visible'
          }
        }}
      >
        <>
          <Box
            className="imgSuccess"
            component="img"
            src={'/assets/gif/searching-photos.gif'}
            alt="icon-success"
            sx={{ width: '133px', position: 'absolute', top: '-65px', zIndex: '9999' }}
          />
          <DialogContent sx={{ p: 1, mb: 2 }}>
            <Stack flexDirection={'column'} alignItems={'center'} justifyContent={'center'} sx={{ mb: 4 }}>
              <Box sx={{ mb: 2, mt: 2 }}>
                <Typography component={'h3'} fontSize={16} textAlign={'center'}>
                  HOLD TIGHT, WE&apos;RE ANALYZING YOUR NEW SELFIE
                </Typography>
              </Box>
              <Typography component={'h6'} fontSize={14} textAlign={'center'}>
                We&apos;re currently processing your latest photo upload. Please check back after 5 hours to retake your
                selfie.
              </Typography>
            </Stack>

            <Button color="primary" variant="outlined" className="btn btnPrimary btnIcon" href="" onClick={onSubmit}>
              Back to Home
            </Button>
          </DialogContent>
        </>
      </Dialog>
    </React.Fragment>
  );
};

export default ModalCooldown;
