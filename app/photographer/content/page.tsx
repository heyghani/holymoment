'use client';
// import modules
import React, { Suspense } from 'react';
import { Box, Container, Grid, Tab, Tabs } from '@mui/material';
import { CloudArrowUp, DownloadSimple } from '@phosphor-icons/react';

// import components
import TableContent from '@/components/pages/photographer/content/table';

// import context
import { StoreContext } from '@/contexts/context';

// import interfaces
import { IContentList } from '@/libs/interfaces/common';

// import services
import { contentListService } from '@/libs/services';

const ContentPage = () => {
  const { state, actions } = React.useContext(StoreContext);

  const [value, setValue] = React.useState(0);
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const [contentList, setContentList] = React.useState<IContentList>({
    content: [],
    page: 1,
    lastPage: 0,
    total: 0
  });

  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    async function fetchData() {
      const request = {
        page: state.pagination.currentPage.toString() || '1',
        query: state.filter.query || '',
        start_date: state.filter.start_date || '',
        end_date: state.filter.end_date || ''
      };

      const dataContent = await contentListService(request);

      if (dataContent.data?.content) {
        setContentList(dataContent.data?.content);
      }

      setIsLoading(false);
    }
    fetchData();
  }, [state.pagination, state.filter]);

  return (
    <Container className="withPadding" maxWidth={false}>
      <Grid container>
        <Grid item xs={12} mt={6} mb={3}>
          <h1>CONTENT STATUS</h1>
        </Grid>
        <Grid item xs={12} sx={{ borderBottom: '1px solid #FFFFFF33' }}>
          <Tabs value={value} onChange={handleChange}>
            <Tab icon={<CloudArrowUp size={24} />} iconPosition="start" label="UPLOADED" />
            <Tab icon={<DownloadSimple size={24} />} iconPosition="start" label="DOWNLOADED" />
          </Tabs>
        </Grid>
      </Grid>
      <Container className="contentWrapper" maxWidth={false} sx={{ p: '0 !important' }}>
        <TableContent
          isLoading={isLoading}
          data={contentList.content}
          totalData={contentList.total}
          page={contentList.page}
          totalPage={contentList.lastPage}
        />
      </Container>
    </Container>
  );
};

export default ContentPage;
