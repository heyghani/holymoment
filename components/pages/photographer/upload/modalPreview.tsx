'use client';
//import modules
import React from 'react';
import { Dialog, Card, CardMedia } from '@mui/material';

interface ModalPreviewProps {
  open: boolean;
  image: string;
  handleClose: () => void;
}

const ModalPreview = (props: ModalPreviewProps) => {
  const { open, image, handleClose } = props;
  return (
    <React.Fragment>
      <Dialog maxWidth="lg" open={open} onClose={handleClose}>
        <Card sx={{ position: 'relative' }}>
          <CardMedia
            component="img"
            src={image}
            style={{
              width: 'auto',
              height: 'auto',
              maxWidth: '100%',
              maxHeight: 'calc(100vh - 64px)'
            }}
          />
        </Card>
      </Dialog>
    </React.Fragment>
  );
};

export default ModalPreview;
