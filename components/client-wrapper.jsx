'use client';

import { useTheme } from './theme-provider';

export function ClientWrapper({ children }) {
    const { isDarkMode } = useTheme();

    return (
        <div className={`flex flex-col min-h-screen px-6 bg-noise sm:px-12 transition-colors ${
            isDarkMode 
                ? 'bg-neutral-900 text-neutral-100' 
                : 'bg-blue-900 text-white'
        }`}>
            <div className="flex flex-col w-full max-w-5xl mx-auto grow">
                {children}
            </div>
        </div>
    );
}