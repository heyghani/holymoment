export interface IRegister {
  email: string;
  phone_number: string;
  fullname: string;
}

export interface ISignIn {
  phone_number: string;
}

export interface IVerificationOTP {
  phone_number: string;
}
