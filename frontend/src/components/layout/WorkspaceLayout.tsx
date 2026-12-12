import Sidebar from './Sidebar';
import Header from './Header';

export default function WorkspaceLayout({ children, name }: { name: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-light-background lg:flex lg:flex-row">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <Header name={name} />
        <main className="mx-auto w-full max-w-screen-2xl min-w-0 flex-1 px-3 py-4 sm:p-gutter-xl lg:px-8 lg:py-6">{children}</main>
      </div>
    </div>
  );
}
