// import modules
import React from 'react';
import MomentReportContent from '@/components/pages/user/moment/report';

// import services
import { reportContentService, downloadService } from '@/libs/services';

const getReportContentType = async () => {
  const res = await reportContentService.getReportContent();
  return res;
};

const getDetailPhoto = async (photoId: number) => {
  const res = await downloadService.detailPhoto(photoId);
  return res;
};

interface ReportPageProps {
  params: {
    id: number;
  };
  searchParams: {
    detail: string;
  };
}

const ReportPage: React.FC<ReportPageProps> = async props => {
  const { searchParams } = props;
  const reportContent = await getReportContentType();
  const photo = await getDetailPhoto(props.params.id);
  return <MomentReportContent reportContent={reportContent.data?.report_content} photo={photo.data?.detail_photo} />;
};

export default ReportPage;
