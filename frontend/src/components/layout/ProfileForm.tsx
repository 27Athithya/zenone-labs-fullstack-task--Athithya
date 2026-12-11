'use client';

import { useActionState } from 'react';
import { saveProfile } from '@/services/profile';

export default function ProfileForm({firstName, lastName, email}: {firstName:string; lastName:string; email:string}) {
  const [message, action, pending] = useActionState(saveProfile, '');
  const field = 'block w-full mt-1 p-3 border border-light-outline-variant bg-light-background rounded-md';
  return <form action={action} className="grid gap-4 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 sm:grid-cols-2">
    <h2 className="font-headline text-title-lg sm:col-span-2">Account profile</h2>
    <label>First name<input className={field} name="firstName" maxLength={80} pattern={String.raw`.*\S.*`} required defaultValue={firstName} /></label>
    <label>Last name<input className={field} name="lastName" maxLength={80} defaultValue={lastName} /></label>
    <dl className="sm:col-span-2"><dt>Sign-in email</dt><dd className="break-all text-light-on-surface-variant">{email}</dd></dl>
    <div className="sm:col-span-2 flex flex-wrap items-center gap-4"><button disabled={pending} className="rounded-md bg-light-primary text-light-on-primary px-4 py-2">{pending ? 'Saving…' : 'Save changes'}</button><span role="status">{message}</span></div>
  </form>;
}