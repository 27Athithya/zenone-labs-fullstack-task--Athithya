export default function KanbanPage() {
  return (
    <div className="flex flex-col gap-gutter-lg mx-auto">
    <section className="flex flex-wrap items-center justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-light-on-surface">Kanban Board</h1>
        <p className="font-body text-body-sm text-light-on-surface-variant">Track sprint tasks across workflow stages from backlog to completion.</p>
      </div>
      <div className="flex items-center gap-gutter-sm">
        <button type="button" className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-label-md text-light-on-surface">
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">filter_list</span>
          <span>Filter</span>
        </button>
        <button type="button" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm hover:opacity-95">
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">add</span>
          <span>Create Task</span>
        </button>
      </div>
    </section>

    {/* 4 Kanban Columns */}
    <section aria-label="Kanban workflow columns" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-start">

      {/* Column 1: To Do */}
      <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-md">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-light-outline"></span>
            <h2 className="font-headline text-title-md text-light-on-surface">To Do</h2>
            <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-todo-bg text-on-status-todo-bg text-label-sm tabular-nums">3</span>
          </div>
          <button type="button" aria-label="Add task to To Do" className="text-light-on-surface-variant hover:text-light-on-surface"><span className="material-symbols-outlined text-title-lg">add</span></button>
        </header>

        <div className="flex flex-col gap-gutter-sm">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md shadow-sm flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-progress-bg text-on-status-progress-bg text-label-sm">Medium</span>
              <span className="material-symbols-outlined text-body-md text-light-on-surface-variant" aria-hidden="true">more_horiz</span>
            </div>
            <h3 className="font-body text-title-md text-light-on-surface">API integration</h3>
            <p className="text-body-sm text-light-on-surface-variant">Integrate task APIs with backend and handle error states.</p>
            <footer className="flex items-center justify-between pt-gutter-xs border-t border-light-outline-variant">
              <span className="inline-flex items-center gap-gutter-xs text-label-sm text-light-on-surface-variant tabular-nums">
                <span className="material-symbols-outlined text-label-md" aria-hidden="true">calendar_today</span>
                <span>Jan 29</span>
              </span>
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrBOo3hly2kxcb0a5SADiYUUzFTE-zzb1pTXb-g-PW3-pjf42N732m2BGcvmuWqT8_eJja6Hv72YQ0F7VTxKNI0zk6frBXyfdpCB1cP6WVlzxNukkOIkIEMjQMDpCZk4cS6xxjNWT6IW4kPmbMGaViLlihnBvP4OK2uibnePuINSaOf8eE_mZJC1458dnoNUicoJnZCH3B9OZecDnijmDMEL7JPnTl8Mb1EI89NeV-Cx7UdyD74" alt="John Doe" className="w-6 h-6 rounded-full object-cover border border-light-outline-variant" />
            </footer>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md shadow-sm flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-overdue-bg text-on-status-overdue-bg text-label-sm">High</span>
              <span className="material-symbols-outlined text-body-md text-light-on-surface-variant" aria-hidden="true">more_horiz</span>
            </div>
            <h3 className="font-body text-title-md text-light-on-surface">Deploy to production</h3>
            <p className="text-body-sm text-light-on-surface-variant">Deploy the application to Render and verify functionality.</p>
            <footer className="flex items-center justify-between pt-gutter-xs border-t border-light-outline-variant">
              <span className="inline-flex items-center gap-gutter-xs text-label-sm text-light-on-surface-variant tabular-nums">
                <span className="material-symbols-outlined text-label-md" aria-hidden="true">calendar_today</span>
                <span>Feb 02</span>
              </span>
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrBOo3hly2kxcb0a5SADiYUUzFTE-zzb1pTXb-g-PW3-pjf42N732m2BGcvmuWqT8_eJja6Hv72YQ0F7VTxKNI0zk6frBXyfdpCB1cP6WVlzxNukkOIkIEMjQMDpCZk4cS6xxjNWT6IW4kPmbMGaViLlihnBvP4OK2uibnePuINSaOf8eE_mZJC1458dnoNUicoJnZCH3B9OZecDnijmDMEL7JPnTl8Mb1EI89NeV-Cx7UdyD74" alt="John Doe" className="w-6 h-6 rounded-full object-cover border border-light-outline-variant" />
            </footer>
          </article>
        </div>
      </div>

      {/* Column 2: In Progress */}
      <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-md">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-light-secondary-container"></span>
            <h2 className="font-headline text-title-md text-light-on-surface">In Progress</h2>
            <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-progress-bg text-on-status-progress-bg text-label-sm tabular-nums">3</span>
          </div>
          <button type="button" aria-label="Add task to In Progress" className="text-light-on-surface-variant hover:text-light-on-surface"><span className="material-symbols-outlined text-title-lg">add</span></button>
        </header>

        <div className="flex flex-col gap-gutter-sm">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md shadow-sm flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-overdue-bg text-on-status-overdue-bg text-label-sm">High</span>
              <span className="material-symbols-outlined text-body-md text-light-on-surface-variant" aria-hidden="true">more_horiz</span>
            </div>
            <h3 className="font-body text-title-md text-light-on-surface">Design landing page</h3>
            <p className="text-body-sm text-light-on-surface-variant">Create a modern and responsive landing page for TaskFlow.</p>
            <footer className="flex items-center justify-between pt-gutter-xs border-t border-light-outline-variant">
              <span className="inline-flex items-center gap-gutter-xs text-label-sm text-light-on-surface-variant tabular-nums">
                <span className="material-symbols-outlined text-label-md" aria-hidden="true">calendar_today</span>
                <span>Jan 28</span>
              </span>
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrBOo3hly2kxcb0a5SADiYUUzFTE-zzb1pTXb-g-PW3-pjf42N732m2BGcvmuWqT8_eJja6Hv72YQ0F7VTxKNI0zk6frBXyfdpCB1cP6WVlzxNukkOIkIEMjQMDpCZk4cS6xxjNWT6IW4kPmbMGaViLlihnBvP4OK2uibnePuINSaOf8eE_mZJC1458dnoNUicoJnZCH3B9OZecDnijmDMEL7JPnTl8Mb1EI89NeV-Cx7UdyD74" alt="John Doe" className="w-6 h-6 rounded-full object-cover border border-light-outline-variant" />
            </footer>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md shadow-sm flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-progress-bg text-on-status-progress-bg text-label-sm">Medium</span>
              <span className="material-symbols-outlined text-body-md text-light-on-surface-variant" aria-hidden="true">more_horiz</span>
            </div>
            <h3 className="font-body text-title-md text-light-on-surface">Write documentation</h3>
            <p className="text-body-sm text-light-on-surface-variant">Prepare project documentation and setup guide.</p>
            <footer className="flex items-center justify-between pt-gutter-xs border-t border-light-outline-variant">
              <span className="inline-flex items-center gap-gutter-xs text-label-sm text-light-on-surface-variant tabular-nums">
                <span className="material-symbols-outlined text-label-md" aria-hidden="true">calendar_today</span>
                <span>Jan 30</span>
              </span>
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrBOo3hly2kxcb0a5SADiYUUzFTE-zzb1pTXb-g-PW3-pjf42N732m2BGcvmuWqT8_eJja6Hv72YQ0F7VTxKNI0zk6frBXyfdpCB1cP6WVlzxNukkOIkIEMjQMDpCZk4cS6xxjNWT6IW4kPmbMGaViLlihnBvP4OK2uibnePuINSaOf8eE_mZJC1458dnoNUicoJnZCH3B9OZecDnijmDMEL7JPnTl8Mb1EI89NeV-Cx7UdyD74" alt="John Doe" className="w-6 h-6 rounded-full object-cover border border-light-outline-variant" />
            </footer>
          </article>
        </div>
      </div>

      {/* Column 3: In Review */}
      <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-md">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-light-primary"></span>
            <h2 className="font-headline text-title-md text-light-on-surface">In Review</h2>
            <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-overdue-bg text-on-status-overdue-bg text-label-sm tabular-nums">2</span>
          </div>
          <button type="button" aria-label="Add task to In Review" className="text-light-on-surface-variant hover:text-light-on-surface"><span className="material-symbols-outlined text-title-lg">add</span></button>
        </header>

        <div className="flex flex-col gap-gutter-sm">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md shadow-sm flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-overdue-bg text-on-status-overdue-bg text-label-sm">High</span>
              <span className="material-symbols-outlined text-body-md text-light-on-surface-variant" aria-hidden="true">more_horiz</span>
            </div>
            <h3 className="font-body text-title-md text-light-on-surface">Set up CI/CD pipeline</h3>
            <p className="text-body-sm text-light-on-surface-variant">Automate build, lint, and staging deploys on pull requests.</p>
            <footer className="flex items-center justify-between pt-gutter-xs border-t border-light-outline-variant">
              <span className="inline-flex items-center gap-gutter-xs text-label-sm text-light-on-surface-variant tabular-nums">
                <span className="material-symbols-outlined text-label-md" aria-hidden="true">calendar_today</span>
                <span>Feb 04</span>
              </span>
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrBOo3hly2kxcb0a5SADiYUUzFTE-zzb1pTXb-g-PW3-pjf42N732m2BGcvmuWqT8_eJja6Hv72YQ0F7VTxKNI0zk6frBXyfdpCB1cP6WVlzxNukkOIkIEMjQMDpCZk4cS6xxjNWT6IW4kPmbMGaViLlihnBvP4OK2uibnePuINSaOf8eE_mZJC1458dnoNUicoJnZCH3B9OZecDnijmDMEL7JPnTl8Mb1EI89NeV-Cx7UdyD74" alt="John Doe" className="w-6 h-6 rounded-full object-cover border border-light-outline-variant" />
            </footer>
          </article>
        </div>
      </div>

      {/* Column 4: Completed */}
      <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-md">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-light-tertiary-container"></span>
            <h2 className="font-headline text-title-md text-light-on-surface">Completed</h2>
            <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg text-label-sm tabular-nums">18</span>
          </div>
          <button type="button" aria-label="Add task to Completed" className="text-light-on-surface-variant hover:text-light-on-surface"><span className="material-symbols-outlined text-title-lg">add</span></button>
        </header>

        <div className="flex flex-col gap-gutter-sm">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md shadow-sm flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg text-label-sm">Low</span>
              <span className="material-symbols-outlined text-body-md text-light-tertiary" aria-hidden="true">check_circle</span>
            </div>
            <h3 className="font-body text-title-md text-light-on-surface">Fix login validation</h3>
            <p className="text-body-sm text-light-on-surface-variant">Resolve form validation issues in the authentication flow.</p>
            <footer className="flex items-center justify-between pt-gutter-xs border-t border-light-outline-variant">
              <span className="inline-flex items-center gap-gutter-xs text-label-sm text-light-on-surface-variant tabular-nums">
                <span className="material-symbols-outlined text-label-md" aria-hidden="true">calendar_today</span>
                <span>Jan 25</span>
              </span>
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrBOo3hly2kxcb0a5SADiYUUzFTE-zzb1pTXb-g-PW3-pjf42N732m2BGcvmuWqT8_eJja6Hv72YQ0F7VTxKNI0zk6frBXyfdpCB1cP6WVlzxNukkOIkIEMjQMDpCZk4cS6xxjNWT6IW4kPmbMGaViLlihnBvP4OK2uibnePuINSaOf8eE_mZJC1458dnoNUicoJnZCH3B9OZecDnijmDMEL7JPnTl8Mb1EI89NeV-Cx7UdyD74" alt="John Doe" className="w-6 h-6 rounded-full object-cover border border-light-outline-variant" />
            </footer>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md shadow-sm flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg text-label-sm">Medium</span>
              <span className="material-symbols-outlined text-body-md text-light-tertiary" aria-hidden="true">check_circle</span>
            </div>
            <h3 className="font-body text-title-md text-light-on-surface">User testing interviews</h3>
            <p className="text-body-sm text-light-on-surface-variant">Synthesize usability findings from 6 customer sessions.</p>
            <footer className="flex items-center justify-between pt-gutter-xs border-t border-light-outline-variant">
              <span className="inline-flex items-center gap-gutter-xs text-label-sm text-light-on-surface-variant tabular-nums">
                <span className="material-symbols-outlined text-label-md" aria-hidden="true">calendar_today</span>
                <span>Jan 23</span>
              </span>
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrBOo3hly2kxcb0a5SADiYUUzFTE-zzb1pTXb-g-PW3-pjf42N732m2BGcvmuWqT8_eJja6Hv72YQ0F7VTxKNI0zk6frBXyfdpCB1cP6WVlzxNukkOIkIEMjQMDpCZk4cS6xxjNWT6IW4kPmbMGaViLlihnBvP4OK2uibnePuINSaOf8eE_mZJC1458dnoNUicoJnZCH3B9OZecDnijmDMEL7JPnTl8Mb1EI89NeV-Cx7UdyD74" alt="John Doe" className="w-6 h-6 rounded-full object-cover border border-light-outline-variant" />
            </footer>
          </article>
        </div>
      </div>

    </section>


    </div>
  );
}
