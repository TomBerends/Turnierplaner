import React from 'react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="max-w-2xl pt-14 justify-self-center">
            { children }
        </div>
    );
}
