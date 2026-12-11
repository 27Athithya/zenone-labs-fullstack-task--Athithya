import './auth.css';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <main className="auth-shell"><div className="auth-art"><strong>TaskFlow</strong></div><div className="auth-panel">{children}</div></main>;
}