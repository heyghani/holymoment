import { TextFieldProps } from '../TextField';

export interface FormikFieldProps extends Partial<Omit<TextFieldProps, 'onBlur'>> {
  name: string;
  fieldType: FormikFieldType;
  styles?: {
    paddingY?: string;
    iconRightMargin?: string;
    hideSelectedIcon?: boolean;
    container?: object;
    //   label?: LabelStyle;
    radio?: object;
  };
  onBlur?: (
    e: // | React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
    // | React.ChangeEvent<HTMLInputElement>
    // | React.ChangeEvent<HTMLButtonElement>
    any // FIXME: fix type here
  ) => void;
  inputMode?: 'email' | 'search' | 'tel' | 'text' | 'url' | 'none' | 'numeric' | 'decimal' | undefined;
  onChange?: (e: any) => void;
  fieldValidation?: (value: any) => void;
}

export enum FormikFieldType {
  TextField = 'text'
}
