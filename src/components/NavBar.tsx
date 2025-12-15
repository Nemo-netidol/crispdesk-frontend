import { useNavigate, useLocation } from 'react-router-dom';

interface NavItem {
    path: string;
    icon: string;
    label: string;
}

const navItems: NavItem[] = [
    { path: '/order-entry', icon: 'post_add', label: 'Order Entry' },
    { path: '/order-tracking', icon: 'list_alt', label: 'Tracking' },
    { path: '/member', icon: 'groups', label: 'Members' },
];

const NavBar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (path: string) => {
        if (path === '/order-entry') {
            return location.pathname === '/' || location.pathname === '/order-entry';
        }
        return location.pathname === path;
    };

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-40 bg-surface-light border-t border-border-light h-[80px] pb-4">
            <div className="grid grid-cols-3 h-full">
                {navItems.map((item) => {
                    const active = isActive(item.path);
                    return (
                        <button
                            key={item.path}
                            onClick={() => navigate(item.path)}
                            className="flex flex-col items-center justify-center gap-1 border-none bg-transparent cursor-pointer relative transition-colors hover:bg-black/5"
                        >
                            {active && (
                                <div className="absolute top-0 w-12 h-[3px] bg-primary rounded-b-full" />
                            )}
                            <span
                                className={`material-symbols-outlined text-[26px] ${active ? 'filled text-primary' : 'text-text-secondary'
                                    }`}
                            >
                                {item.icon}
                            </span>
                            <span
                                className={`text-[10px] tracking-tight ${active ? 'font-bold text-primary' : 'font-medium text-text-secondary'
                                    }`}
                            >
                                {item.label}
                            </span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
};

export default NavBar;
