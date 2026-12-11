import { requireProfile } from '@/services/session';
import ProfileForm from '@/components/layout/ProfileForm';
export default async function SettingsPage() { const profile = await requireProfile();
  return (
    <div className="flex flex-col gap-gutter-lg max-w-4xl mx-auto">
    <header className="flex flex-col gap-gutter-xs">
      <h1 className="font-headline text-headline-lg text-light-on-surface">Settings</h1>
      <p className="font-body text-body-sm text-light-on-surface-variant">Manage your account profile, notification preferences, and workspace defaults.</p>
    </header>

    <ProfileForm firstName={profile.firstName || ""} lastName={profile.lastName || ""} email={profile.email} />{/* Notifications & Preferences */}
    <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
      <h2 className="font-headline text-title-lg text-light-on-surface">Notifications</h2>
      <div className="divide-y divide-light-outline-variant">
        <label className="py-gutter-sm flex items-center justify-between gap-gutter-md cursor-pointer">
          <div className="flex flex-col">
            <span className="text-body-md text-light-on-surface font-medium">Due date reminders</span>
            <span className="text-body-sm text-light-on-surface-variant">Receive an alert 24 hours before a task deadline.</span>
          </div>
          <input type="checkbox" defaultChecked className="rounded-sm border-light-outline text-light-primary focus:ring-light-primary" />
        </label>
        <label className="py-gutter-sm flex items-center justify-between gap-gutter-md cursor-pointer">
          <div className="flex flex-col">
            <span className="text-body-md text-light-on-surface font-medium">Weekly productivity digest</span>
            <span className="text-body-sm text-light-on-surface-variant">Get a Monday summary of completed tasks and sprint velocity.</span>
          </div>
          <input type="checkbox" defaultChecked className="rounded-sm border-light-outline text-light-primary focus:ring-light-primary" />
        </label>
      </div>
    </section>

    {/* Danger Zone */}
    <section className="bg-light-surface-container-lowest border border-light-error rounded-lg p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-xs">
        <h2 className="font-headline text-title-md text-light-error">Danger Zone</h2>
        <p className="text-body-sm text-light-on-surface-variant">Permanently delete your workspace tasks and account history.</p>
      </div>
      <button type="button" className="px-gutter-md py-gutter-sm rounded-md bg-light-error text-light-on-error text-label-md hover:opacity-95">
        <span>Delete Account</span>
      </button>
    </section>


    </div>
  );
}
