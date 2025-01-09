import ReportSuccessComponent from '@/components/pages/user/moment/success';
import { directChatService } from '@/libs/services';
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

const fetchDirectChat = async () => {
  const res = await directChatService();
  return res;
};

const ReportStatusPage: React.FC<PaymentStatusPageProps> = async props => {
  const directChat = await fetchDirectChat();

  return <ReportSuccessComponent directChat={directChat.data?.direct_chat} />;
};

export default ReportStatusPage;
