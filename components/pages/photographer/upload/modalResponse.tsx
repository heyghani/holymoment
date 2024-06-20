'use client';
// import modules
import React from 'react';
import { useRouter } from 'next/navigation';
import { Box, Button, Dialog, DialogContent, DialogContentText } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';

interface ModalResponseProps {
  type: 'success' | 'failed';
  open: boolean;
  handleClose: () => void;
}

const ModalResponse = (props: ModalResponseProps) => {
  const { type, open, handleClose } = props;
  const router = useRouter();

  return (
    <React.Fragment>
      <Dialog
        open={open}
        onClose={() => {
          type === 'success' ? router.push('/') : handleClose();
        }}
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
        {type === 'success' ? (
          <>
            <Box
              component="img"
              src={'/assets/GeneralSuccess.png'}
              alt=""
              sx={{ width: '350px', position: 'absolute', top: '-150px', left: '-80px', zIndex: '9999' }}
            />
            <DialogContent sx={{ p: 1, mb: 2 }}>
              <Box sx={{ mb: 2 }}>
                <h3>UPLOAD SUCCESS</h3>
              </Box>
              <DialogContentText>
                Your moments has been successfully uploaded to our server. You can now track your content status on
                dashboard
              </DialogContentText>
            </DialogContent>
            <Button
              color="primary"
              variant="contained"
              className="btn btnPrimary btnIcon"
              onClick={() => {
                router.push('/photographer');
              }}
              endIcon={<ArrowForward />}
            >
              Go to Dashboard
            </Button>
          </>
        ) : (
          <>
            <Box
              component="img"
              src={'/assets/UploadFailed.png'}
              alt=""
              sx={{ width: '350px', position: 'absolute', top: '-150px', left: '-80px', zIndex: '9999' }}
            />
            <DialogContent sx={{ p: 1, mb: 2 }}>
              <Box sx={{ mb: 2 }}>
                <h3>UPLOAD FAILED</h3>
              </Box>
              <DialogContentText>
                We&apos;re sorry, but it seems your upload didn&apos;t go through. Please check your internet connection
                and try again
              </DialogContentText>
            </DialogContent>
            <Button
              color="primary"
              variant="contained"
              className="btn btnPrimary btnIcon"
              onClick={() => {
                router.push('/photographer');
              }}
              endIcon={<ArrowForward />}
            >
              Go to Dashboard
            </Button>
          </>
        )}
      </Dialog>
    </React.Fragment>
  );
};

export default ModalResponse;
