import WorkspaceLayout from '@/components/layout/WorkspaceLayout';

export default function SettingsPage() {
  return (
    <WorkspaceLayout>
      <div className="flex flex-col gap-gutter-lg">
        {/* Page Header */}
        <section className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-light-on-surface">Settings</h1>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Manage your account and preferences
          </p>
        </section>

        {/* Settings Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-1">
            <nav className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-sm">
              <ul className="flex flex-col gap-gutter-xs">
                <li>
                  <button className="w-full text-left px-gutter-md py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-body text-label-lg">
                    Profile
                  </button>
                </li>
                <li>
                  <button className="w-full text-left px-gutter-md py-gutter-sm rounded-md text-light-on-surface opacity-85 hover:opacity-100 hover:bg-light-surface-container font-body text-body-md">
                    Account
                  </button>
                </li>
                <li>
                  <button className="w-full text-left px-gutter-md py-gutter-sm rounded-md text-light-on-surface opacity-85 hover:opacity-100 hover:bg-light-surface-container font-body text-body-md">
                    Notifications
                  </button>
                </li>
                <li>
                  <button className="w-full text-left px-gutter-md py-gutter-sm rounded-md text-light-on-surface opacity-85 hover:opacity-100 hover:bg-light-surface-container font-body text-body-md">
                    Appearance
                  </button>
                </li>
                <li>
                  <button className="w-full text-left px-gutter-md py-gutter-sm rounded-md text-light-on-surface opacity-85 hover:opacity-100 hover:bg-light-surface-container font-body text-body-md">
                    Security
                  </button>
                </li>
              </ul>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-2">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm">
              <h2 className="font-headline text-title-lg text-light-on-surface mb-gutter-lg">Profile Settings</h2>

              <form className="flex flex-col gap-gutter-lg">
                {/* Avatar */}
                <div className="flex items-center gap-gutter-md">
                  <img
                    src="https://ui-avatars.com/api/?name=John+Doe&background=9E4718&color=fff&size=96"
                    alt="Profile avatar"
                    className="w-20 h-20 rounded-full border-2 border-light-outline-variant"
                  />
                  <div className="flex flex-col gap-gutter-xs">
                    <button
                      type="button"
                      className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-light-primary text-light-on-primary text-label-md"
                    >
                      Change Avatar
                    </button>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      JPG, PNG or GIF. Max size 2MB
                    </p>
                  </div>
                </div>

                {/* Name Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="firstName" className="font-body text-label-md text-light-on-surface">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      defaultValue="John"
                      className="px-gutter-md py-gutter-sm rounded-md bg-light-background border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="lastName" className="font-body text-label-md text-light-on-surface">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      defaultValue="Doe"
                      className="px-gutter-md py-gutter-sm rounded-md bg-light-background border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="email" className="font-body text-label-md text-light-on-surface">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    defaultValue="john.doe@example.com"
                    className="px-gutter-md py-gutter-sm rounded-md bg-light-background border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>

                {/* Bio */}
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="bio" className="font-body text-label-md text-light-on-surface">
                    Bio
                  </label>
                  <textarea
                    id="bio"
                    rows={4}
                    defaultValue="Product designer and developer passionate about creating beautiful user experiences."
                    className="px-gutter-md py-gutter-sm rounded-md bg-light-background border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary resize-none"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm"
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-md bg-light-background border border-light-outline-variant text-light-on-surface font-body text-label-md"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </main>
        </div>
      </div>
    </WorkspaceLayout>
  );
}
