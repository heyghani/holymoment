// import modules
import React from 'react';
import { Box } from '@mui/material';

// import components

// import services
import { downloadService } from '@/libs/services';
import DownloadHistoryContent from '@/components/pages/user/download/history';

const fetchDownloadTransaction = async (session_id: string) => {
  const res = await downloadService.viewTransaction(session_id);
  return res;
};

interface DownloadHistoryPageProps {
  params: {
    id: string;
  };
}

const DownloadHistoryPage: React.FC<DownloadHistoryPageProps> = async props => {
  const transaction = await fetchDownloadTransaction(props.params.id);

  return (
    <Box className="withPadding">
      <DownloadHistoryContent transaction={transaction.data?.view_transaction} />
    </Box>
  );
};

export default DownloadHistoryPage;
