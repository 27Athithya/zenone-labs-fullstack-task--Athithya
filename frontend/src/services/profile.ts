'use server';

import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { api, sessionCookie } from './session';

export async function saveProfile(_: string, fields: FormData) {
  const firstName = String(fields.get('firstName') || '').trim();
  const lastName = String(fields.get('lastName') || '').trim();
  if (!firstName) return 'Enter your first name.';
  try {
    const token = (await cookies()).get(sessionCookie)?.value;
    const response = await fetch(api + '/users/profile', { method: 'PUT',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ firstName, lastName }) });
    if (!response.ok) return 'Could not save your profile.';
  } catch { return 'Could not reach the server.'; }
  revalidatePath('/', 'layout');
  return 'Profile saved.';
}