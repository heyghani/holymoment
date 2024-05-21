// import modules
import React from 'react';
import Link from 'next/link';
import PropTypes from 'prop-types';
import { Typography } from '@mui/material';
import { useRouter } from 'next/navigation';

// import context
import { StoreContext } from '@/contexts/context';

// import services
import { verificationService } from '@/libs/services';

const ResendCode = ({ resendTime, phoneNumber }: { resendTime: number; phoneNumber: string }) => {
  const { state, actions } = React.useContext(StoreContext);
  const router = useRouter();
  const [counter, setCounter] = React.useState(resendTime);
  const [canResend, setCanResend] = React.useState(false);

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

    const body = {
      phone_number: phoneNumber
    };

    await verificationService(body);

    actions.UPDATE_NOTIFICATION({
      show: true,
      message: 'We have resent you the OTP for verification.',
      type: 'success',
      position: {
        vertical: 'top',
        horizontal: 'center'
      }
    });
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
    <p className="label">
      Didn’t get your code?{' '}
      {canResend ? (
        <Link href="#" onClick={handleResend} style={{ color: '#FFC90D' }}>
          Resend
        </Link>
      ) : (
        <Typography component={'span'} style={{ fontSize: '12px' }}>
          Resend in {formatTime(counter)}
        </Typography>
      )}
    </p>
  );
};

ResendCode.propTypes = {
  resendTime: PropTypes.number.isRequired,
  phoneNumber: PropTypes.string.isRequired
};

export default ResendCode;
