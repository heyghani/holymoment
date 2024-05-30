'use client';

// import modules
import React from 'react';

// import modules
import PaymentFailedComponent from '@/components/pages/payment/status/failed';
import PaymentSuccessComponent from '@/components/pages/payment/status/success';
import PaymentWaitingComponent from '@/components/pages/payment/status/waiting';

const PaymentStatusPage = () => {
  if (false) {
    return <PaymentFailedComponent />;
  }

  if (false) {
    return <PaymentSuccessComponent />;
  }

  if (true) {
    return <PaymentWaitingComponent />;
  }
};

export default PaymentStatusPage;
