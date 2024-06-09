// import modules
import React from 'react';

// import interfaces
import { IPhoto } from '@/libs/interfaces/user';

// import utils
import { encryptUtils } from '@/utils';

import { cartService } from '@/libs/services';
import DirectCheckoutContent from '@/components/pages/user/moment/checkout';

const directCheckout = async (photoId: number) => {
  const res = await cartService.directCheckoutPhoto({ photo: photoId });
  return res;
};

interface MomentCheckoutPageProps {
  params: {
    id: number;
  };
}

const MomentCheckoutPage: React.FC<MomentCheckoutPageProps> = async props => {
  const cart = await directCheckout(props.params.id);

  return <DirectCheckoutContent cart={cart.data?.direct_checkout} />;
};

export default MomentCheckoutPage;
