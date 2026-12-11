export default function CalendarPage() {
  return (
    <div className="flex flex-col gap-gutter-lg mx-auto">
    <section className="flex flex-wrap items-center justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-light-on-surface">Calendar</h1>
        <p className="font-body text-body-sm text-light-on-surface-variant">Monthly schedule and upcoming task deadlines for January 2026.</p>
      </div>
      <div className="flex flex-wrap items-center gap-gutter-sm">
        <div className="inline-flex items-center gap-gutter-xs bg-light-surface-container-lowest border border-light-outline-variant rounded-md px-gutter-sm py-gutter-xs">
          <button type="button" aria-label="Previous month" className="p-1 text-light-on-surface-variant hover:text-light-on-surface"><span className="material-symbols-outlined text-body-md">chevron_left</span></button>
          <span className="font-headline text-label-lg text-light-on-surface px-gutter-sm">January 2026</span>
          <button type="button" aria-label="Next month" className="p-1 text-light-on-surface-variant hover:text-light-on-surface"><span className="material-symbols-outlined text-body-md">chevron_right</span></button>
        </div>
        <button type="button" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm hover:opacity-95">
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">add</span>
          <span>Schedule Task</span>
        </button>
      </div>
    </section>

    {/* Monthly Calendar Grid */}
    <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-sm overflow-x-auto" role="region" aria-label="Monthly calendar" tabIndex={0}>
      <div className="min-w-[38rem]">
      <div className="grid grid-cols-7 border-b border-light-outline-variant bg-light-background text-center py-gutter-sm">
        <span className="text-label-md text-light-on-surface-variant">Sun</span>
        <span className="text-label-md text-light-on-surface-variant">Mon</span>
        <span className="text-label-md text-light-on-surface-variant">Tue</span>
        <span className="text-label-md text-light-on-surface-variant">Wed</span>
        <span className="text-label-md text-light-on-surface-variant">Thu</span>
        <span className="text-label-md text-light-on-surface-variant">Fri</span>
        <span className="text-label-md text-light-on-surface-variant">Sat</span>
      </div>

      <div className="grid grid-cols-7 divide-x divide-y divide-light-outline-variant">
        {/* Prev Month Padding */}
        <div className="min-h-24 p-gutter-sm bg-light-background text-light-on-surface-variant text-label-sm tabular-nums">28</div>
        <div className="min-h-24 p-gutter-sm bg-light-background text-light-on-surface-variant text-label-sm tabular-nums">29</div>
        <div className="min-h-24 p-gutter-sm bg-light-background text-light-on-surface-variant text-label-sm tabular-nums">30</div>
        <div className="min-h-24 p-gutter-sm bg-light-background text-light-on-surface-variant text-label-sm tabular-nums">31</div>
        {/* Jan 1 - 3 */}
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">1</div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">2</div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">3</div>

        {/* Week 2: Jan 4 - 10 */}
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">4</div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">5</div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">6</div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums flex flex-col gap-gutter-xs">
          <span>7</span>
          <span className="px-gutter-xs py-gutter-xs rounded-sm bg-status-completed-bg text-on-status-completed-bg text-label-sm truncate">Sprint Kickoff</span>
        </div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">8</div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">9</div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">10</div>

        {/* Week 3: Jan 11 - 17 */}
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">11</div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">12</div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums flex flex-col gap-gutter-xs">
          <span>13</span>
          <span className="px-gutter-xs py-gutter-xs rounded-sm bg-status-progress-bg text-on-status-progress-bg text-label-sm truncate">Design Review</span>
        </div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">14</div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">15</div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">16</div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">17</div>

        {/* Week 4: Jan 18 - 24 */}
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">18</div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">19</div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">20</div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">21</div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">22</div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums flex flex-col gap-gutter-xs">
          <span>23</span>
          <span className="px-gutter-xs py-gutter-xs rounded-sm bg-status-completed-bg text-on-status-completed-bg text-label-sm truncate">User Testing</span>
        </div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">24</div>

        {/* Week 5: Jan 25 - 31 */}
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums flex flex-col gap-gutter-xs">
          <span>25</span>
          <span className="px-gutter-xs py-gutter-xs rounded-sm bg-status-completed-bg text-on-status-completed-bg text-label-sm truncate">Fix login validation</span>
        </div>
        <div className="min-h-24 p-gutter-sm bg-light-surface-container-low text-label-sm tabular-nums flex flex-col gap-gutter-xs">
          <span className="w-6 h-6 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center font-semibold">26</span>
          <span className="px-gutter-xs py-gutter-xs rounded-sm bg-status-progress-bg text-on-status-progress-bg text-label-sm truncate">Today: Standup</span>
        </div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">27</div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums flex flex-col gap-gutter-xs">
          <span>28</span>
          <span className="px-gutter-xs py-gutter-xs rounded-sm bg-status-overdue-bg text-on-status-overdue-bg text-label-sm truncate">Design landing page</span>
        </div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums flex flex-col gap-gutter-xs">
          <span>29</span>
          <span className="px-gutter-xs py-gutter-xs rounded-sm bg-status-progress-bg text-on-status-progress-bg text-label-sm truncate">API integration</span>
        </div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums flex flex-col gap-gutter-xs">
          <span>30</span>
          <span className="px-gutter-xs py-gutter-xs rounded-sm bg-status-progress-bg text-on-status-progress-bg text-label-sm truncate">Write documentation</span>
        </div>
        <div className="min-h-24 p-gutter-sm text-label-sm text-light-on-surface tabular-nums">31</div>
      </div>
      </div>
    </section>


    </div>
  );
}
