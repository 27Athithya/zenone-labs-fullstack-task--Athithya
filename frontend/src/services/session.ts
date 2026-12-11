import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';
export const sessionCookie = 'taskflow-session';

export async function requireProfile() {
  const token = (await cookies()).get(sessionCookie)?.value;
  if (!token) redirect('/login');
  const response = await fetch(api + '/users/profile', {
    headers: { Authorization: 'Bearer ' + token }, cache: 'no-store',
  });
  if (response.status === 401 || response.status === 403) redirect('/login');
  if (!response.ok) throw new Error('Could not load your workspace.');
  return response.json();
}