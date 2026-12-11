export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-gutter-lg max-w-4xl mx-auto">
    <header className="flex flex-col gap-gutter-xs">
      <h1 className="font-headline text-headline-lg text-light-on-surface">Settings</h1>
      <p className="font-body text-body-sm text-light-on-surface-variant">Manage your account profile, notification preferences, and workspace defaults.</p>
    </header>

    {/* Profile Identity Card */}
    <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
      <div className="flex items-center gap-gutter-md">
        <img src="https://lh3.googleusercontent.com/aida/ALJJyrBOo3hly2kxcb0a5SADiYUUzFTE-zzb1pTXb-g-PW3-pjf42N732m2BGcvmuWqT8_eJja6Hv72YQ0F7VTxKNI0zk6frBXyfdpCB1cP6WVlzxNukkOIkIEMjQMDpCZk4cS6xxjNWT6IW4kPmbMGaViLlihnBvP4OK2uibnePuINSaOf8eE_mZJC1458dnoNUicoJnZCH3B9OZecDnijmDMEL7JPnTl8Mb1EI89NeV-Cx7UdyD74" alt="John Doe" className="w-16 h-16 rounded-full object-cover border border-light-outline-variant" />
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-title-lg text-light-on-surface">John Doe</h2>
          <p className="text-body-sm text-light-on-surface-variant">Product Designer · TaskFlow Workspace</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm">
        <label className="flex flex-col gap-gutter-xs">
          <span className="text-label-md text-light-on-surface">Full Name</span>
          <input type="text" defaultValue="John Doe" className="min-w-0 w-full rounded-md bg-light-background border border-light-outline-variant text-body-md text-light-on-surface px-3 py-gutter-sm focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
        </label>
        <label className="flex flex-col gap-gutter-xs">
          <span className="text-label-md text-light-on-surface">Email Address</span>
          <input type="email" defaultValue="john@taskflow.io" className="min-w-0 w-full rounded-md bg-light-background border border-light-outline-variant text-body-md text-light-on-surface px-3 py-gutter-sm focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
        </label>
      </div>

      <div className="flex justify-end">
        <button type="button" className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-95">
          <span>Save Changes</span>
        </button>
      </div>
    </section>

    {/* Notifications & Preferences */}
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
