// import modules
import 'server-only';
import { JWTPayload, SignJWT, jwtVerify } from 'jose';

// import constant
import { SESSION_KEY } from '@/libs/common/constant';

// define constant
const sessionKey = SESSION_KEY;
const encodedKey = new TextEncoder().encode(sessionKey);

export async function encrypt(payload: JWTPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1d')
    .sign(encodedKey);
}

export async function decrypt(session: string) {
  try {
    const { payload } = await jwtVerify(session, encodedKey, {
      algorithms: ['HS256']
    });
    return payload;
  } catch (error) {
    console.error('Failed to verify session');
  }
}
