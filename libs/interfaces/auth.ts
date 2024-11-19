export interface ISignUp {
  email: string;
  phone_number: string;
  fullname: string;
}

export interface ISignIn {
  phone_number: string;
}

export interface ISignInToken {
  token: string;
}

export interface IVerificationOTP {
  phone_number: string;
  'g-recaptcha-response': string;
}

export interface ISignInPhotographer {
  username: string;
  password: string;
  'g-recaptcha-response': string;
}
