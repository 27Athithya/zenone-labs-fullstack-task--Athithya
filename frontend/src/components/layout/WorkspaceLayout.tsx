import Sidebar from './Sidebar';
import Header from './Header';

export default function WorkspaceLayout({ children, name }: { name: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <Header name={name} />
        <main className="flex-1 min-w-0 p-gutter-md sm:p-gutter-xl max-w-screen-2xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
