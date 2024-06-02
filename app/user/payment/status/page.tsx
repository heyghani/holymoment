'use client';

// import modules
import React from 'react';

// import modules
import PaymentFailedComponent from '@/components/pages/payment/status/failed';
import PaymentSuccessComponent from '@/components/pages/payment/status/success';
import PaymentWaitingComponent from '@/components/pages/payment/status/waiting';

// import utils
import { encryptUtils } from '@/utils';

interface PaymentStatusPageProps {
  searchParams: {
    payment: string;
  };
}

export interface IPayment {
  is_payment_pending: boolean;
  checkout_url: string;
  session_id: string;
}

const PaymentStatusPage: React.FC<PaymentStatusPageProps> = props => {
  const { searchParams } = props;
  const payment: IPayment = JSON.parse(encryptUtils.decrypt(JSON.parse(searchParams.payment)));

  if (false) {
    return <PaymentFailedComponent />;
  }

  if (false) {
    return <PaymentSuccessComponent />;
  }

  if (payment.is_payment_pending) {
    return <PaymentWaitingComponent payment={payment} />;
  }
};

export default PaymentStatusPage;
