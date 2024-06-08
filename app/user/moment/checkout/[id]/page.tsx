// import modules
import React from 'react';
import MomentReportContent from '@/components/pages/user/moment/report';

// import services
import { reportContentService } from '@/libs/services';

// import interfaces
import { IPhoto } from '@/libs/interfaces/user';

// import utils
import { encryptUtils } from '@/utils';

import { cartService } from '@/libs/services';
import DirectCheckoutContent from '@/components/pages/user/moment/checkout';

const fetchCurrentCart = async (promo_code: string = '') => {
  const res = await cartService.getCurrentCart({ promo_code });
  return res;
};

interface MomentCheckoutPageProps {
  params: {
    id: number;
  };
  searchParams: {
    detail: string;
  };
}

const MomentCheckoutPage: React.FC<MomentCheckoutPageProps> = async props => {
  const { searchParams } = props;
  const currentCart = await fetchCurrentCart();

  const photo: IPhoto = JSON.parse(encryptUtils.decrypt(JSON.parse(searchParams.detail)));
  return <DirectCheckoutContent cart={currentCart.data?.cart} searchParams={searchParams.detail} photo={photo} />;
};

export default MomentCheckoutPage;
