'use client';
// import modules
import React from 'react';

// import components
import TableContent from '@/components/pages/photographer/content/table';

// import interfaces
import { IContentList } from '@/libs/interfaces/common';

// import services
import { contentListService } from '@/libs/services';
import ContentDetail from './contentDetail';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/rootReducer';

const UploadedContentComponent = () => {
  const { filter, pagination } = useSelector((state: RootState) => state);

  const [isLoading, setIsLoading] = React.useState(true);
  const [contentList, setContentList] = React.useState<IContentList>({
    content: [],
    page: 1,
    lastPage: 0,
    total: 0
  });

  React.useEffect(() => {
    async function fetchData() {
      setIsLoading(true);

      const request = {
        page: pagination.currentPage.toString() || '1',
        query: filter.query || '',
        start_date: filter.start_date || '',
        end_date: filter.end_date || ''
      };

      const dataContent = await contentListService(request);

      if (dataContent.data?.content) {
        setContentList(dataContent.data?.content);
      }
      setTimeout(() => {
        setIsLoading(false);
      }, 1000);
    }
    fetchData();
  }, [pagination, filter]);

  return (
    <TableContent
      isLoading={isLoading}
      data={contentList.content}
      totalData={contentList.total}
      page={contentList.page}
      totalPage={contentList.lastPage}
    />
  );
};

export default UploadedContentComponent;
