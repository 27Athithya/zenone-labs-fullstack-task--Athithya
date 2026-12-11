'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { api, sessionCookie } from './session';

export async function authenticate(mode: 'login' | 'register', _: string, fields: FormData) {
  if (mode !== 'login' && mode !== 'register') return 'Invalid form.';
  const email = String(fields.get('email') || '').trim();
  const password = String(fields.get('password') || '');
  if (!email || !password) return 'Enter your email and password.';
  try {
    const response = await fetch(api + '/auth/' + mode, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, firstName: fields.get('firstName') || undefined }),
    });
    if (response.status === 401) return 'Email or password is incorrect.';
    if (!response.ok) return mode === 'register' ? 'Could not create this account. If already registered, sign in.' : 'Sign-in failed. Please try again.';
    const { token } = await response.json();
    if (typeof token !== 'string' || !token) return 'The server did not return a session.';
    (await cookies()).set(sessionCookie, token, { httpOnly: true, sameSite: 'lax', path: '/', secure: process.env.NODE_ENV === 'production', maxAge: 604800 });
  } catch {
    return 'Cannot reach TaskFlow. Please try again.';
  }
  redirect('/dashboard');
}

export async function signOut() {
  (await cookies()).delete(sessionCookie);
  redirect('/login');
}