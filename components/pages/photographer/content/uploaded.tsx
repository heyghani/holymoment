'use client';
// import modules
import React from 'react';

// import components
import TableContent from '@/components/pages/photographer/content/table';

// import context
import { StoreContext } from '@/contexts/context';

// import interfaces
import { IContentList } from '@/libs/interfaces/common';

// import services
import { contentListService } from '@/libs/services';
import ContentDetail from './contentDetail';

const UploadedContentComponent = () => {
  const { state, actions } = React.useContext(StoreContext);
  const [isLoading, setIsLoading] = React.useState(true);
  const [detailId, setDetailId] = React.useState<string | null>(null);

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
        page: state.pagination.currentPage.toString() || '1',
        query: state.filter.query || '',
        start_date: state.filter.start_date || '',
        end_date: state.filter.end_date || ''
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
  }, [state.pagination, state.filter]);

  const handleSetDetail = (id: string) => {
    setDetailId(id);
  };

  const handleClearDetail = () => {
    setDetailId(null);
  };

  return (
    <>
      {detailId ? (
        <ContentDetail id={detailId} handleClear={handleClearDetail} />
      ) : (
        <TableContent
          isLoading={isLoading}
          data={contentList.content}
          totalData={contentList.total}
          page={contentList.page}
          totalPage={contentList.lastPage}
          setDetail={handleSetDetail}
        />
      )}
    </>
  );
};

export default UploadedContentComponent;
