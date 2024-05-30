export { postVerification as verificationService } from './auth';
export { getSignOut as signOutService } from './auth';
export { postSignUp as signUpService } from './auth';
export { postSignIn as signInService } from './auth';

export { postFaceScan as faceScanService } from './user';
export { getUserMe as userProfileService } from './user';
export { getResultPhoto as resultPhotoService } from './user';
export { default as cartService } from './cart';

export { getPhotoLocation as photoLocationService } from './photographer';
export { getPhotoEvent as photoEventService } from './photographer';
export { postSignInPhotographer as signInPhotographerService } from './photographer';
export { postSingleUpload as singleUploadService } from './photographer';
