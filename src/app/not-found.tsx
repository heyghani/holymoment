'use client';

import Link from 'next/link';

interface NotFoundPageProps {}

const NotFound: React.FC<NotFoundPageProps> = props => {
  return (
    <div>
      <h2>Not Found</h2>
      <p>Could not find requested resource</p>
      <Link href="/">Return Home</Link>
    </div>
  );
};

export default NotFound;
