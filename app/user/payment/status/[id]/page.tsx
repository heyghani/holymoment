'use client';

// import modules
import React from 'react';

// import modules
import PaymentFailedComponent from '@/components/pages/payment/status/failed';
import PaymentSuccessComponent from '@/components/pages/payment/status/success';
// import PaymentWaitingComponent from '@/components/pages/payment/status/waiting';

interface PaymentStatusPageProps {
  params: {
    id: string;
  };
  searchParams: {
    payment_status: 'success' | 'failed' | '';
  };
}

const PaymentStatusPage: React.FC<PaymentStatusPageProps> = props => {
  const { searchParams, params } = props;

  if (searchParams.payment_status == 'failed') {
    return <PaymentFailedComponent />;
  }

  if (searchParams.payment_status == 'success') {
    return <PaymentSuccessComponent param={{ session_id: params.id, ...searchParams }} />;
  }

  // if (searchParams.is_payment_pending) {
  //   return <PaymentWaitingComponent payment={payment} />;
  // }
};

export default PaymentStatusPage;
