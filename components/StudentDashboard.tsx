import React, { useState } from 'react';

// --- Icon Components ---
const ICONS = {
    Dashboard: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>,
    Registration: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>,
    Enrolled: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>,
    Opportunities: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>,
    Documentation: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>,
    Resources: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path></svg>,
    Session: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>,
    Scholarship: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 6v-1m0-1V4m0 2.01V8m0 0v1m0-1.01V8m0 0h.01M12 14h.01M12 16h.01M12 18h.01M12 20v-1m0 1v.01M12 22v-1m0 0v-1"></path></svg>,
    Community: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>,
};


const StudentDashboard: React.FC = () => {
    const menuItems = [
        { name: 'Dashboard', icon: ICONS.Dashboard },
        { name: 'Registration / Application', icon: ICONS.Registration },
        { name: 'Current Enrolled', icon: ICONS.Enrolled },
        { name: 'Opportunities', icon: ICONS.Opportunities },
        { name: 'Documentation', icon: ICONS.Documentation },
        { name: 'Study Resources', icon: ICONS.Resources },
        { name: 'Expert Session', icon: ICONS.Session },
        { name: 'Scholarship', icon: ICONS.Scholarship },
        { name: 'Community', icon: ICONS.Community },
    ];
    
    const recommendedCourses = [
        { name: "Computer Science & Engineering", university: "via JEE Mains / Advanced" },
        { name: "Biotechnology", university: "via NEET / University Exams" },
        { name: "Graphic Design", university: "via NID / UCEED" },
    ];
    
    const timelineEvents = [
        { date: "June 28", title: "JEE Advanced application deadline", time: "11:59 PM" },
        { date: "July 05", title: "Expert Session: 'Choosing the Right Branch'", time: "4:00 PM" },
        { date: "July 15", title: "Common App portal opens", time: "All Day" },
        { date: "Aug 01", title: "Scholarship application deadline", time: "5:00 PM" },
    ];

    const freeResources = [
        { name: "Khan Academy", description: "Free courses in Math, Science & Engineering.", url: "https://www.khanacademy.org/", icon: ICONS.Resources },
        { name: "NPTEL", description: "Quality engineering and science courses from IITs.", url: "https://nptel.ac.in/", icon: ICONS.Enrolled },
        { name: "freeCodeCamp", description: "Learn to code for free and build real projects.", url: "https://www.freecodecamp.org/", icon: ICONS.Documentation },
        { name: "Coursera for Students", description: "Access courses from top universities for free.", url: "https://www.coursera.org/for-university-and-college-students", icon: ICONS.Scholarship }
    ];

    return (
        <div className="flex h-[calc(100vh-5rem)] bg-slate-50 font-sans">
            {/* Sidebar */}
            <aside className="fixed md:relative top-20 left-0 z-30 w-64 bg-[#0A2540] text-white h-full flex-shrink-0">
                <nav className="mt-4 p-2">
                    {menuItems.map(item => (
                        <a href="#" key={item.name} className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${item.name === 'Dashboard' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`}>
                            <item.icon />
                            <span className="ml-4">{item.name}</span>
                        </a>
                    ))}
                </nav>
            </aside>

            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Main Content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 p-6 md:p-8">
                    <div className="max-w-7xl mx-auto">
                         <h1 className="text-3xl font-bold text-[#0A2540] mb-8">Welcome, Student!</h1>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Left Column: Recommendations & Resources */}
                            <div className="lg:col-span-2 space-y-8">
                                <div>
                                    <h2 className="text-2xl font-bold text-[#0A2540] mb-6">Recommended Stream / Courses</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        {recommendedCourses.map(course => (
                                            <div key={course.name} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200/80 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                                                <h3 className="font-bold text-lg text-blue-700">{course.name}</h3>
                                                <p className="text-sm text-slate-500 mt-1">{course.university}</p>
                                                <button className="mt-4 text-sm font-semibold text-white bg-gradient-to-r from-cyan-400 via-emerald-400 to-yellow-400 px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">
                                                    Explore
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                
                                <div>
                                    <h2 className="text-2xl font-bold text-[#0A2540] mb-6">Free Study Resources</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {freeResources.map(resource => (
                                            <a href={resource.url} key={resource.name} target="_blank" rel="noopener noreferrer" className="bg-white p-6 rounded-xl shadow-sm border border-slate-200/80 hover:shadow-lg hover:border-blue-400 hover:-translate-y-1 transition-all duration-300 flex items-center space-x-4">
                                                <div className="bg-emerald-100 text-emerald-600 p-3 rounded-lg flex-shrink-0">
                                                    <resource.icon />
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-slate-800">{resource.name}</h4>
                                                    <p className="text-sm text-slate-500 mt-1">{resource.description}</p>
                                                </div>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            
                            {/* Right Column: Timeline */}
                            <div className="lg:col-span-1">
                                <h2 className="text-2xl font-bold text-[#0A2540] mb-6">Timeline</h2>
                                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200/80">
                                    <div className="flow-root">
                                        <ul className="-mb-8">
                                            {timelineEvents.map((event, eventIdx) => (
                                                <li key={event.title}>
                                                    <div className="relative pb-8">
                                                        {eventIdx !== timelineEvents.length - 1 ? (
                                                            <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-slate-200" aria-hidden="true"></span>
                                                        ) : null}
                                                        <div className="relative flex space-x-3">
                                                            <div>
                                                                <span className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center ring-8 ring-white">
                                                                    <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                                                </span>
                                                            </div>
                                                            <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                                                                <div>
                                                                    <p className="text-sm font-semibold text-slate-800">{event.title}</p>
                                                                    <p className="text-sm text-slate-500">{event.time}</p>
                                                                </div>
                                                                <div className="text-right text-sm whitespace-nowrap text-slate-500">
                                                                    <time>{event.date}</time>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default StudentDashboard;
