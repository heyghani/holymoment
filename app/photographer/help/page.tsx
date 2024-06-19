// import modules
import React from 'react';
import { Box, Stack, Toolbar } from '@mui/material';
import HelpContent from '@/components/pages/help/content';

// import service
import { directChatService } from '@/libs/services';

const fetchDirectChat = async () => {
  const res = await directChatService();
  return res;
};

interface HelpPageProps {}

const HelpPage: React.FC<HelpPageProps> = async props => {
  const directChat = await fetchDirectChat();

  return (
    <Box className="withPadding">
      <Toolbar />
      <HelpContent directChat={directChat.data?.direct_chat} />
    </Box>
  );
};

export default HelpPage;
