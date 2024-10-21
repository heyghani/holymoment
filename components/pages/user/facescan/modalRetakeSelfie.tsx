'use client';

import React from 'react';
import { Box, Button, Dialog, DialogContent, Stack, Typography } from '@mui/material';
import { ArrowRight } from '@phosphor-icons/react';

interface ModalRetakeSelfieProps {
  open: boolean;
  handleClose: () => void;
  onSubmit: () => void;
}

const ModalRetakeSelfie = (props: ModalRetakeSelfieProps) => {
  const { open, handleClose, onSubmit } = props;

  return (
    <React.Fragment>
      <Dialog
        open={open}
        maxWidth={'sm'}
        fullWidth
        className={'modalRetake'}
        onClose={handleClose}
        PaperProps={{
          sx: {
            position: 'relative',
            background: '#111111',
            borderRadius: '12px',
            border: '1px solid #303030',
            padding: '18px',
            overflow: 'visible'
          }
        }}
      >
        <DialogContent sx={{ p: 1, mb: 2 }}>
          <Box sx={{ mb: 2 }}>
            <h3 style={{ fontSize: '16px' }}>READY FOR A RETAKE?</h3>
          </Box>
          <Typography component={'h6'} fontSize={14}>
            You&apos;re about to retake your selfie. Your new photo will be processed in the background, which may take
            some time for us to analyze.
            <br /> <br />
            Your photos on the Download Center page will not be affected and will still be available.
          </Typography>
          <Stack flexDirection={'row'} justifyContent={'space-between'} sx={{ mt: 4 }} gap={'10px'}>
            <Button color="primary" variant="outlined" className="btn " disabled={false} onClick={handleClose}>
              Cancel
            </Button>
            <Button color="primary" variant="contained" className="btn" disabled={false} onClick={onSubmit}>
              <Stack flexDirection="row" alignItems="center" gap={'5px'}>
                <span>
                  <strong>Continue</strong>
                </span>
                <ArrowRight size={20} />
              </Stack>
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>
    </React.Fragment>
  );
};

export default ModalRetakeSelfie;
