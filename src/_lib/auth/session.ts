import 'server-only';

// import Iron from '@hapi/iron';
import { cookies } from 'next/headers';
import { SESSION_AGE, SESSION_NAME } from '../common/constant';
import { IResponseUser, ISession } from '../interfaces/common';
import { decrypt, encrypt } from './session-cookies';

const sessionAge = parseInt(SESSION_AGE as string) || 86400;
const sessionName = SESSION_NAME || 'token-hwmoment';

export const setLoginSession = async (payload: ISession) => {
  const expiredAt = new Date(Date.now() + sessionAge * 1000);
  const token = payload.session;
  const user = payload.user;
  const session = await encrypt({ expiredAt, token, user });

  cookies().set(sessionName, session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    expires: expiredAt,
    path: '/',
    sameSite: 'lax'
  });
};

export const getLoginSession = async (): Promise<ISession | undefined> => {
  const cookie = cookies().get(sessionName)?.value;
  if (!cookie) {
    return;
  }
  const session = await decrypt(cookie);
  if (!session) {
    return;
  }

  return { session: session?.token as string, user: session?.user as IResponseUser };
};

export const deleteLoginSession = () => {
  cookies().delete(sessionName);
  return;
};
