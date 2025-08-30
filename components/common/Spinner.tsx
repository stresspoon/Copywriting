
import React from 'react';

interface SpinnerProps {
    className?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({ className = 'w-8 h-8' }) => {
    return (
        <div className={`${className} animate-spin rounded-full border-4 border-solid border-purple-500 border-t-transparent`}></div>
    );
};
