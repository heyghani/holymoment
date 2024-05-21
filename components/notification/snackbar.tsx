'use client';
// import modules
import React, { useContext } from 'react';
import { Alert, Snackbar } from '@mui/material';

// import context
import { StoreContext } from '@/contexts/context';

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
      anchorOrigin={state.notification.position}
      open={state.notification.show}
      autoHideDuration={5000}
      onClose={handleClose}
      message={state.notification.message}
    >
      <Alert onClose={handleClose} variant="filled" severity={state.notification.type}>
        {state.notification.message}
      </Alert>
    </Snackbar>
  );
};

export default SnackbarNotification;
