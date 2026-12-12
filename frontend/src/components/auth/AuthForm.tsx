'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { authenticate } from '@/services/auth.service';

const demoEmail = 'demo@taskflow.example';
const demoPassword = 'TaskFlowDemo29!';

export default function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const register = mode === 'register';
  const [error, submit, pending] = useActionState(authenticate.bind(null, mode), '');
  return <section className="auth-form">
    <h1>{register ? 'Create an account' : 'Welcome back'}</h1>
    <p>{register ? 'Set up your TaskFlow workspace.' : 'Sign in to your TaskFlow workspace.'}</p>
    <form action={submit}>
      {register && <label>First name<input name="firstName" maxLength={80} pattern={String.raw`.*\S.*`} autoComplete="given-name" required /></label>}
      <label>Email address<input name="email" type="email" maxLength={254} autoComplete="email" required /></label>
      <label>Password<input name="password" type="password" autoComplete={register ? 'new-password' : 'current-password'} minLength={register ? 8 : undefined} required /></label>
      {register && <small>Use at least 8 characters.</small>}
      <button disabled={pending}>{pending ? 'Please wait…' : register ? 'Create account' : 'Sign in'}</button>
    </form>
    {error && <p role="alert">{error}</p>}
    {!register && (
      <form action={submit} className="demo-login" aria-labelledby="demo-login-heading">
        <h2 id="demo-login-heading">Testing</h2>
        <dl>
          <div><dt>Email</dt><dd>{demoEmail}</dd></div>
          <div><dt>Password</dt><dd>{demoPassword}</dd></div>
        </dl>
        <input type="hidden" name="email" value={demoEmail} />
        <input type="hidden" name="password" value={demoPassword} />
        <button disabled={pending}>Auto Login</button>
      </form>
    )}
    <p>{register ? 'Already have an account?' : 'New to TaskFlow?'} <Link href={register ? '/login' : '/register'}>{register ? 'Sign in' : 'Create an account'}</Link></p>
  </section>;
}