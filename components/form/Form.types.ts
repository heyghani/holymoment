// define select data
interface SelectData {
  id: string | number;
  name: string;
}

// define select component props
interface SelectComponentProps {
  options: SelectData[];
}

// define autocompleted component props
interface AutocompletedProps extends SelectComponentProps {
  handleChange?: (event: any, value: any) => void;
}

// define switch component props
interface SwitchComponentProps {
  label: string;
  disabled: boolean;
}

// define upload props
interface UploadProps {
  accept: string;
}
