import type { ReactNode } from 'react';

interface HeaderProps {
    title: string;
    leftAction?: ReactNode;
    rightAction?: ReactNode;
}

const Header = ({ title, leftAction, rightAction }: HeaderProps) => {
    return (
        <header className="sticky top-0 z-20 bg-surface-light shadow-sm">
            <div className="flex items-center px-4 py-3 justify-between">
                <div className="flex w-10 items-center justify-start">
                    {leftAction}
                </div>
                <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
                    {title}
                </h2>
                <div className="flex w-10 items-center justify-end">
                    {rightAction}
                </div>
            </div>
        </header>
    );
};

export default Header;
