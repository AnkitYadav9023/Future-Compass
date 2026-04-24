import React from 'react';

// --- SVG Icon Components ---
const ICONS = {
    Dashboard: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>,
    StudentScope: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>,
    Finance: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>,
    Counseling: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
    Settings: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
    Logout: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>,
};


const Sidebar: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
    const navItems = [
        { name: 'Dashboard', icon: ICONS.Dashboard, active: true },
        { name: 'Student Scope', icon: ICONS.StudentScope },
        { name: 'Finance', icon: ICONS.Finance },
        { name: 'Career Counselling', icon: ICONS.Counseling },
    ];
    return (
        <div className="w-64 bg-slate-800 text-white flex flex-col fixed top-20 h-[calc(100vh-5rem)]">
            <nav className="flex-1 p-3 space-y-2 mt-4">
                {navItems.map(item => (
                    <a href="#" key={item.name} className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors ${item.active ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`}>
                        <item.icon />
                        <span className="font-medium text-sm">{item.name}</span>
                    </a>
                ))}
            </nav>
            <div className="p-3 border-t border-slate-700">
                <a href="#" className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-slate-700">
                    <ICONS.Settings />
                    <span className="font-medium text-sm">Settings</span>
                </a>
                <button onClick={onLogout} className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-slate-700">
                    <ICONS.Logout />
                    <span className="font-medium text-sm">Logout</span>
                </button>
            </div>
        </div>
    );
};

const StatCard: React.FC<{ title: string; value: string; change: string; changeType: 'increase' | 'decrease' | 'neutral'; children: React.ReactNode }> = ({ title, value, change, changeType, children }) => {
    const changeColor = {
        increase: 'text-green-500',
        decrease: 'text-red-500',
        neutral: 'text-slate-500'
    }[changeType];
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

const PerformanceChart: React.FC = () => {
    const subjects = [
        { name: 'Physics', score: 85, color: 'bg-blue-500' },
        { name: 'Chemistry', score: 92, color: 'bg-green-500' },
        { name: 'Maths', score: 78, color: 'bg-yellow-500' },
        { name: 'English', score: 95, color: 'bg-purple-500' },
        { name: 'Computer Sci', score: 88, color: 'bg-red-500' },
    ];
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="font-bold text-lg text-slate-800 mb-4">Student Performance</h2>
            <div className="flex justify-around items-end h-48 space-x-4">
                {subjects.map(subject => (
                    <div key={subject.name} className="flex flex-col items-center flex-1">
                        <div className="relative w-full h-full flex items-end">
                            <div className={`${subject.color} w-full rounded-t-md`} style={{ height: `${subject.score}%` }}>
                                <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-xs font-bold text-slate-700">{subject.score}%</span>
                            </div>
                        </div>
                        <p className="text-xs text-slate-500 mt-2">{subject.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};


const ParentDashboard: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
    return (
        <div className="flex bg-slate-100">
            <Sidebar onLogout={onLogout}/>
            <main className="flex-1 ml-64 p-8">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">Good morning, Mrs. Davis</h1>
                        <p className="text-slate-500">Here is an overview of Emma's progress.</p>
                    </div>
                    <button className="bg-blue-600 text-white font-semibold px-4 py-2.5 rounded-lg hover:bg-blue-700">
                        Schedule Appointment
                    </button>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                     <StatCard title="Overall Progress" value="88%" change="+3% this month" changeType="increase"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg></StatCard>
                     <StatCard title="Attendance" value="97%" change="2 days absent" changeType="neutral"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></StatCard>
                     <StatCard title="Upcoming Deadlines" value="3" change="JEE Apps due soon" changeType="neutral"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg></StatCard>
                     <StatCard title="Fees Due" value="$0" change="All paid" changeType="increase"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 6v-1m0-1V4m0 2.01V8m0 0v1m0-1.01V8m0 0h.01M12 14h.01M12 16h.01M12 18h.01M12 20v-1m0 1v.01M12 22v-1m0 0v-1" /></svg></StatCard>
                </div>

                {/* Main Content Area */}
                <div className="grid grid-cols-3 gap-6">
                    <div className="col-span-2 space-y-6">
                        <PerformanceChart />
                        <div className="bg-white p-6 rounded-xl shadow-sm">
                            <h2 className="font-bold text-lg text-slate-800 mb-4">Student Scope by Field</h2>
                            <ul className="space-y-3">
                                {['Engineering (High Match)', 'Data Science (Good Match)', 'Biotechnology (Potential fit)'].map(item =>(
                                    <li key={item} className="p-3 bg-slate-50 rounded-lg flex justify-between items-center">
                                        <span className="font-semibold text-slate-700">{item}</span>
                                        <a href="#" className="text-xs font-bold text-blue-600 hover:underline">EXPLORE</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    
                    <div className="col-span-1 space-y-6">
                         <div className="bg-white p-6 rounded-xl shadow-sm">
                            <h2 className="font-bold text-lg text-slate-800 mb-4">Finance</h2>
                            <div className="space-y-3">
                               <div className="flex justify-between items-center">
                                   <p className="text-sm text-slate-600">Annual Tution Fee</p>
                                   <p className="font-bold text-sm text-slate-800">$1,200</p>
                               </div>
                               <div className="flex justify-between items-center">
                                   <p className="text-sm text-slate-600">Status</p>
                                   <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-green-100 text-green-700">Paid</span>
                               </div>
                               <button className="w-full text-sm bg-white border border-slate-300 mt-2 px-4 py-2 rounded-lg font-semibold text-slate-700 hover:bg-slate-50">Download Receipt</button>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm">
                             <h2 className="font-bold text-lg text-slate-800 mb-4">Career Counselling</h2>
                             <ul className="space-y-3 text-sm">
                                {["Session with Dr. Sharma (Completed)", "Resource: Understanding STEM Careers", "Next Appointment: July 15th"].map(item =>(
                                     <li key={item} className="flex items-center space-x-2 text-slate-600">
                                        <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                                        <span>{item}</span>
                                     </li>
                                 ))}
                             </ul>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ParentDashboard;