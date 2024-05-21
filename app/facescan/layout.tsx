'use client';
// import modules

interface FaceLayoutPageProps {
  children: React.ReactNode;
}

const FaceLayout: React.FC<FaceLayoutPageProps> = props => {
  return <div>{props.children}</div>;
};

export default FaceLayout;
