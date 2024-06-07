// import modules
import React from 'react';
import MomentReportContent from '@/components/pages/user/moment/report';

// import services
import { reportContentService } from '@/libs/services';

// import interfaces
import { IPhoto } from '@/libs/interfaces/user';

// import utils
import { encryptUtils } from '@/utils';

const getReportContentType = async () => {
  const res = await reportContentService.getReportContent();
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
  const photo: IPhoto = JSON.parse(encryptUtils.decrypt(JSON.parse(searchParams.detail)));
  return <MomentReportContent reportContent={reportContent.data?.report_content} photo={photo} />;
};

export default ReportPage;
