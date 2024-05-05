interface RegisterLayoutPageProps {
  children: React.ReactNode;
}

const RegisterLayout: React.FC<RegisterLayoutPageProps> = props => {
  return <div>{props.children}</div>;
};

export default RegisterLayout;
