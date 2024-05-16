'use client';

import React, { useContext } from 'react';
import { StoreContext } from '@/_context/context';
import { IconButton, Snackbar } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const SnackbarNotification = () => {
  const { state, actions } = useContext(StoreContext);

  const handleClose = () => {
    actions.UPDATE_NOTIFICATION({
      ...state.notification,
      show: false
    });
  };

  return (
    <Snackbar
      open={state.notification.show}
      onClose={handleClose}
      message={state.notification.message}
      autoHideDuration={5000}
      action={
        <React.Fragment>
          <IconButton
            size="small"
            aria-label="close"
            color="inherit"
            onClick={handleClose}
            sx={{
              color: '#000',
              padding: 0
            }}
          >
            <CloseIcon sx={{ width: '1.5rem', height: '1.5rem' }} />
          </IconButton>
        </React.Fragment>
      }
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      ContentProps={{
        sx: {
          background: '#FFF',
          color: '#000'
        }
      }}
    />
  );
};

export default SnackbarNotification;
