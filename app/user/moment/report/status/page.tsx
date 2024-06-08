'use client';

import ReportSuccessComponent from '@/components/pages/user/moment/success';
// import modules
import React from 'react';

// import modules
// import PaymentWaitingComponent from '@/components/pages/payment/status/waiting';

interface PaymentStatusPageProps {
  params: {
    id: string;
  };
  searchParams: {
    payment_status: 'success' | 'failed' | '';
  };
}

const ReportStatusPage: React.FC<PaymentStatusPageProps> = props => {
  return <ReportSuccessComponent />;
};

export default ReportStatusPage;
