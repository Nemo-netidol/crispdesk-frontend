import { useState } from 'react';
import NavBar from './components/NavBar';
import Header from './components/Header';
import AddMemberForm from './components/AddMemberForm';

interface Member {
    id: number;
    name: string;
    phone: string;
    contractUsed: number;
    contractTotal: number;
    status?: 'active' | 'expired' | 'pending';
}

const membersData: Member[] = [
    {
        id: 1,
        name: 'Jane Doe',
        phone: '090-1234-5678',
        contractUsed: 45,
        contractTotal: 50,
        status: 'active',
    },
    {
        id: 2,
        name: 'John Smith',
        phone: '080-9876-5432',
        contractUsed: 12,
        contractTotal: 30,
        status: 'active',
    },
    {
        id: 3,
        name: 'Alice Brown',
        phone: '070-5555-1234',
        contractUsed: 50,
        contractTotal: 50,
        status: 'expired',
    },
    {
        id: 4,
        name: 'Kenji Sato',
        phone: '090-2222-3333',
        contractUsed: 0,
        contractTotal: 20,
        status: 'active',
    },
];

type FilterType = 'all' | 'active' | 'expired' | 'pending';

const Member = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState<FilterType>('all');
    const [isAddMemberOpen, setIsAddMemberOpen] = useState(false);
    const [members, setMembers] = useState<Member[]>(membersData);

    const handleAddMember = (newMember: { name: string; phone: string; quota: number }) => {
        const member: Member = {
            id: Date.now(),
            name: newMember.name,
            phone: newMember.phone,
            contractUsed: 0,
            contractTotal: newMember.quota,
            status: 'active',
        };
        setMembers([member, ...members]);
    };

    const getProgressColorClass = (member: Member): string => {
        if (member.status === 'expired') return 'bg-gray-400';
        const percentage = (member.contractUsed / member.contractTotal) * 100;
        if (percentage > 80) return 'bg-primary';
        return 'bg-success';
    };

    const getProgressPercentage = (member: Member): number => {
        return Math.max(2, (member.contractUsed / member.contractTotal) * 100);
    };

    const filteredMembers = members.filter((member) => {
        const matchesSearch =
            member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            member.phone.includes(searchQuery);
        const matchesFilter =
            activeFilter === 'all' || member.status === activeFilter;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="bg-cloud-dancer min-h-screen flex flex-col font-display text-text-primary w-full overflow-x-hidden">
            {/* Header */}
            <Header
                title="Member Management"
                rightAction={
                    <button className="flex items-center justify-center w-10 h-10 rounded-full bg-transparent border-none cursor-pointer hover:bg-black/5">
                        <span className="material-symbols-outlined text-text-primary">
                            filter_list
                        </span>
                    </button>
                }
            />

            {/* Main Content */}
            <main className="flex-1 flex flex-col gap-4 pb-48">
                {/* Search Bar */}
                <div className="px-4">
                    <div className="flex items-center w-full h-12 rounded-lg bg-surface-light shadow-sm overflow-hidden">
                        <div className="grid place-items-center h-full w-12 text-text-secondary">
                            <span className="material-symbols-outlined">search</span>
                        </div>
                        <input
                            className="h-full flex-1 border-none bg-transparent pr-4 text-sm text-text-primary placeholder-text-secondary outline-none"
                            placeholder="Search by name or phone..."
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {/* Filter Buttons */}
                <div className="flex gap-2 px-4 overflow-x-auto no-scrollbar">
                    {(['all', 'active', 'expired', 'pending'] as FilterType[]).map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`flex h-9 shrink-0 items-center justify-center rounded-full px-4 border-none cursor-pointer text-sm font-medium transition-shadow ${activeFilter === filter
                                ? 'bg-primary text-text-light shadow-primary'
                                : 'bg-surface-light text-text-primary hover:bg-gray-100'
                                }`}
                        >
                            {filter === 'all' ? 'All Members' : filter.charAt(0).toUpperCase() + filter.slice(1)}
                        </button>
                    ))}
                </div>

                {/* Member Cards */}
                <div className="flex flex-col gap-3 px-4">
                    {filteredMembers.map((member) => (
                        <div
                            key={member.id}
                            className="flex flex-col rounded-lg bg-surface-light p-4 shadow-sm"
                        >
                            {/* Top Row: Name, Phone, Status, More Button */}
                            <div className="flex items-start justify-between mb-3">
                                <div>
                                    <h3 className="text-base font-semibold text-text-primary mb-1">
                                        {member.name}
                                    </h3>
                                    <div className="flex items-center gap-1">
                                        <span className="material-symbols-outlined text-sm text-primary">
                                            call
                                        </span>
                                        <span className="text-sm text-text-secondary">
                                            {member.phone}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    {member.status === 'expired' && (
                                        <span className="px-2 py-1 bg-error-light text-error-text text-xs font-semibold rounded-md">
                                            Expired
                                        </span>
                                    )}
                                    <button className="flex items-center justify-center p-1 border-none bg-transparent cursor-pointer rounded-full hover:bg-gray-100">
                                        <span className="material-symbols-outlined text-text-secondary">
                                            more_vert
                                        </span>
                                    </button>
                                </div>
                            </div>

                            {/* Contract Usage Section */}
                            <div className={member.status === 'expired' ? 'opacity-60' : ''}>
                                <div className="flex justify-between items-center mb-1.5">
                                    <span className="text-[11px] font-semibold text-text-secondary uppercase tracking-wider">
                                        Contract Usage
                                    </span>
                                    <span className="text-xs">
                                        <span className={`font-bold ${member.status === 'expired' ? 'text-text-secondary' : 'text-primary'}`}>
                                            {member.contractUsed}
                                        </span>
                                        <span className="text-text-secondary">
                                            {' '}/ {member.contractTotal} items
                                        </span>
                                    </span>
                                </div>
                                <div className="h-1.5 w-full rounded-full bg-progress-bg-light overflow-hidden">
                                    <div
                                        className={`h-full rounded-full transition-all duration-300 ${getProgressColorClass(member)}`}
                                        style={{ width: `${getProgressPercentage(member)}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            {/* Add New Member Button */}
            <div className="fixed bottom-[88px] left-0 right-0 p-4 bg-gradient-to-t from-cloud-dancer via-cloud-dancer to-transparent pointer-events-none z-30">
                <button
                    onClick={() => setIsAddMemberOpen(true)}
                    className="pointer-events-auto w-full flex items-center justify-center gap-2 h-14 bg-primary text-text-light font-bold text-base rounded-lg border-none cursor-pointer shadow-primary hover:opacity-90 active:scale-[0.98] transition-transform"
                >
                    <span className="material-symbols-outlined">add</span>
                    <span>Add New Member</span>
                </button>
            </div>

            {/* Bottom Navigation */}
            <NavBar />

            {/* Add Member Modal */}
            <AddMemberForm
                isOpen={isAddMemberOpen}
                onClose={() => setIsAddMemberOpen(false)}
                onSubmit={handleAddMember}
            />
        </div>
    );
};

export default Member;


