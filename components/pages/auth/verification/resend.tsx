// import modules
import React from 'react';
import PropTypes from 'prop-types';
import { Link, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';

// import services
import { verificationService } from '@/libs/services';
import { useAppDispatch } from '@/store';
import { updateNotification } from '@/store/slices/notificationSlice';

const ResendCode = ({
  resendTime,
  phoneNumber,
  userAgent
}: {
  resendTime: number;
  phoneNumber: string;
  userAgent: string;
}) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [counter, setCounter] = React.useState(resendTime);
  const [canResend, setCanResend] = React.useState(true);
  const [resendCount, setResendCount] = React.useState(0);
  const maxResendCount = 3;

  React.useEffect(() => {
    if (counter > 0) {
      const timer = setTimeout(() => {
        setCounter(counter - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [counter]);

  const handleResend = async () => {
    if (!phoneNumber) {
      router.back();
      return;
    }

    if (resendCount == maxResendCount) {
      dispatch(
        updateNotification({
          show: true,
          message: 'You have reached limit to resend OTP',
          type: 'error',
          position: {
            vertical: 'top',
            horizontal: 'center'
          }
        })
      );
      return;
    }

    const body = {
      phone_number: phoneNumber
    };

    const response = await verificationService(body, userAgent);
    setResendCount(prev => prev + 1);
    dispatch(
      updateNotification({
        show: true,
        message: response.message || '',
        type: response.isSuccess ? 'success' : 'error',
        position: {
          vertical: 'top',
          horizontal: 'center'
        }
      })
    );
    setCounter(resendTime);
    setCanResend(false);
    return;
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes < 10 ? `0${minutes}` : minutes}:${seconds < 10 ? `0${seconds}` : seconds}`;
  };

  return (
    <p className="label" style={{ textAlign: 'center' }}>
      Didn’t get your code? ({resendCount}/3){' '}
      {canResend ? (
        <Link onClick={handleResend} color="primary">
          Resend
        </Link>
      ) : (
        <Link color="primary">Resend in {formatTime(counter)}</Link>
      )}
    </p>
  );
};

export default ResendCode;
