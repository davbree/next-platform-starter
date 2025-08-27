'use client';

import { useTheme } from './theme-provider';

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();

    return (
        <div className="relative">
            <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="appearance-none bg-white/10 dark:bg-slate-800/50 border border-white/20 dark:border-slate-600 rounded-md px-3 py-2 pr-8 text-sm text-white dark:text-slate-200 backdrop-blur-sm cursor-pointer hover:bg-white/15 dark:hover:bg-slate-700/50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50"
                aria-label="Select theme"
            >
                <option value="system">System</option>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                <svg className="w-4 h-4 text-white/70 dark:text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </div>
        </div>
    );
}