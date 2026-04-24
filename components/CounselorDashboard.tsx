import React from 'react';

// --- SVG Icon Components ---
const DashboardIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;
const ClientsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197m0 0A5.995 5.995 0 0012 12a5.995 5.995 0 00-3-5.197M15 21a9 9 0 00-3-5.197M12 12a5.995 5.995 0 00-3 5.197" /></svg>;
const AppointmentsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
const SessionNotesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
const ResourcesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>;
const MessagesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>;
const ProfileIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
const SettingsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066 2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;


const Sidebar: React.FC = () => {
    const navItems = [
        { name: 'Dashboard', icon: <DashboardIcon />, active: true },
        { name: 'Clients', icon: <ClientsIcon /> },
        { name: 'Appointments', icon: <AppointmentsIcon /> },
        { name: 'Session Notes', icon: <SessionNotesIcon /> },
        { name: 'Resources', icon: <ResourcesIcon /> },
        { name: 'Messages', icon: <MessagesIcon /> },
    ];
    return (
        <div className="w-64 bg-slate-800 text-white flex flex-col fixed top-20 h-[calc(100vh-5rem)]">
            <nav className="flex-1 p-3 space-y-2 mt-4">
                <p className="px-2 text-xs text-slate-400 uppercase tracking-wider">Navigation</p>
                {navItems.map(item => (
                    <a href="#" key={item.name} className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors ${item.active ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`}>
                        {item.icon}
                        <span className="font-medium text-sm">{item.name}</span>
                    </a>
                ))}
            </nav>
            <div className="p-3 border-t border-slate-700">
                <a href="#" className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-slate-700">
                    <ProfileIcon />
                    <span className="font-medium text-sm">Profile</span>
                </a>
                <a href="#" className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-slate-700">
                    <SettingsIcon />
                    <span className="font-medium text-sm">Settings</span>
                </a>
            </div>
        </div>
    );
};

const StatCard: React.FC<{ title: string; value: string; change: string; changeType: 'increase' | 'decrease'; children: React.ReactNode }> = ({ title, value, change, changeType, children }) => {
    const changeColor = changeType === 'increase' ? 'text-green-500' : 'text-red-500';
    return (
        <div className="bg-white p-5 rounded-xl shadow-sm flex items-start space-x-4">
            <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
                {children}
            </div>
            <div>
                <p className="text-sm text-slate-500">{title}</p>
                <p className="text-2xl font-bold text-slate-800">{value}</p>
                <p className={`text-xs font-semibold ${changeColor}`}>{change}</p>
            </div>
        </div>
    );
};

const RecentClientCard: React.FC<{ initial: string; name: string; sessions: number; lastSession: string; nextSession: string; progress: number; status: 'active' | 'pending' | 'completed' }> = ({ initial, name, sessions, lastSession, nextSession, progress, status }) => {
    const statusClasses = {
        active: 'bg-green-100 text-green-700',
        pending: 'bg-yellow-100 text-yellow-700',
        completed: 'bg-blue-100 text-blue-700',
    };
    return (
        <div className="bg-slate-50/50 p-4 rounded-lg border border-slate-200">
            <div className="flex justify-between items-start">
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-500 text-white flex items-center justify-center rounded-full font-bold">{initial}</div>
                    <div>
                        <p className="font-bold text-slate-800">{name}</p>
                        <p className="text-xs text-slate-500">{sessions} sessions</p>
                    </div>
                </div>
                <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${statusClasses[status]}`}>{status}</span>
            </div>
            <div className="text-xs text-slate-500 mt-3 space-y-1">
                <p>Last session: {lastSession}</p>
                <p>Next: {nextSession}</p>
            </div>
            <div className="mt-3">
                <div className="flex justify-between items-center text-xs text-slate-500 mb-1">
                    <span>Progress</span>
                    <span>{progress}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-1.5">
                    <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${progress}%` }}></div>
                </div>
            </div>
        </div>
    );
};

const AppointmentCard: React.FC<{ initial: string; name: string; time: string; duration: string; status: 'confirmed' | 'pending' }> = ({ initial, name, time, duration, status }) => {
    const statusClasses = {
        confirmed: 'bg-green-100 text-green-700',
        pending: 'bg-yellow-100 text-yellow-700',
    };
    return (
        <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-500 text-white flex items-center justify-center rounded-full font-bold">{initial}</div>
            <div className="flex-1">
                <p className="font-bold text-slate-800 text-sm">{name}</p>
                <p className="text-xs text-slate-500">{time} &middot; {duration}</p>
            </div>
            <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${statusClasses[status]}`}>{status}</span>
            <button className="text-sm bg-white border border-slate-300 px-4 py-1.5 rounded-lg font-semibold text-slate-700 hover:bg-slate-50">Join</button>
        </div>
    );
};


const CounselorDashboard: React.FC = () => {
    return (
        <div className="flex bg-slate-100">
            <Sidebar />
            <main className="flex-1 ml-64 p-8">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">Good morning, Dr. Johnson</h1>
                        <p className="text-slate-500">Here's your practice overview for today</p>
                    </div>
                    <div className="flex items-center space-x-4">
                         <button className="bg-blue-600 text-white font-semibold px-4 py-2.5 rounded-lg hover:bg-blue-700">Schedule Appointment</button>
                    </div>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-4 gap-6 mb-8">
                     <StatCard title="Active Clients" value="24" change="+12% (2 new this week)" changeType="increase"><ClientsIcon /></StatCard>
                     <StatCard title="Today's Sessions" value="6" change="3 upcoming" changeType="increase"><AppointmentsIcon /></StatCard>
                     <StatCard title="Session Notes" value="156" change="All up to date" changeType="increase"><SessionNotesIcon /></StatCard>
                     <StatCard title="Success Rate" value="92%" change="+5% (Above average)" changeType="increase"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg></StatCard>
                </div>

                {/* Main Content Area */}
                <div className="grid grid-cols-3 gap-6">
                    <div className="col-span-2 bg-white p-6 rounded-xl shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="font-bold text-lg text-slate-800">Recent Clients</h2>
                            <a href="#" className="text-sm font-semibold text-blue-600 hover:underline">View All</a>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <RecentClientCard initial="SJ" name="Sarah Johnson" sessions={8} lastSession="2 days ago" nextSession="Today, 10:00 AM" progress={75} status="active" />
                            <RecentClientCard initial="MC" name="Mike Chen" sessions={5} lastSession="1 week ago" nextSession="Today, 2:00 PM" progress={60} status="active" />
                            <RecentClientCard initial="ED" name="Emma Davis" sessions={3} lastSession="3 days ago" nextSession="-" progress={40} status="pending" />
                            <RecentClientCard initial="JW" name="James Wilson" sessions={12} lastSession="1 month ago" nextSession="-" progress={100} status="completed" />
                        </div>
                    </div>

                    <div className="col-span-1 space-y-6">
                         <div className="bg-white p-6 rounded-xl shadow-sm">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="font-bold text-lg text-slate-800">Today's Appointments</h2>
                                <a href="#" className="text-sm font-semibold text-blue-600 hover:underline">View All</a>
                            </div>
                             <div className="space-y-4">
                                <AppointmentCard initial="SJ" name="Sarah Johnson" time="10:00 AM" duration="60min" status="confirmed" />
                                <AppointmentCard initial="MC" name="Mike Chen" time="2:00 PM" duration="45min" status="confirmed" />
                                <AppointmentCard initial="ED" name="Emma Davis" time="4:30 PM" duration="60min" status="pending" />
                             </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm">
                             <h2 className="font-bold text-lg text-slate-800 mb-4">Quick Actions</h2>
                             <div className="space-y-3">
                                 <a href="#" className="flex items-start space-x-3 p-3 bg-slate-50 hover:bg-slate-100 rounded-lg">
                                    <SessionNotesIcon />
                                     <div>
                                         <p className="font-semibold text-sm text-slate-700">New Session Note</p>
                                         <p className="text-xs text-slate-500">Document today's sessions</p>
                                     </div>
                                 </a>
                                 <a href="#" className="flex items-start space-x-3 p-3 bg-slate-50 hover:bg-slate-100 rounded-lg">
                                     <ClientsIcon />
                                     <div>
                                         <p className="font-semibold text-sm text-slate-700">Add New Client</p>
                                         <p className="text-xs text-slate-500">Onboard a new student or parent</p>
                                     </div>
                                 </a>
                             </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CounselorDashboard;
