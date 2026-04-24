import React from 'react';

// --- SVG Icon Components ---
const NgoIcon = () => (
    <div className="w-16 h-16 bg-blue-100/70 rounded-lg flex items-center justify-center mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
    </div>
);

const CompetitionIcon = () => (
    <div className="w-16 h-16 bg-blue-100/70 rounded-lg flex items-center justify-center mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 11l3-3m0 0l3 3m-3-3v8m0-13a9 9 0 110 18 9 9 0 010-18z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
    </div>
);

const CompanyIcon = () => (
    <div className="w-16 h-16 bg-blue-100/70 rounded-lg flex items-center justify-center mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
    </div>
);

const activities = [
    {
        icon: <NgoIcon />,
        title: "NGO Visit",
        description: "Social awareness & volunteering.",
    },
    {
        icon: <CompetitionIcon />,
        title: "Interschool Competition",
        description: "Talent, teamwork, innovation.",
    },
    {
        icon: <CompanyIcon />,
        title: "Company Visit",
        description: "Industry tour & interaction with professionals.",
    }
];

const ActivityCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ease-in-out">
        {icon}
        <h3 className="text-xl font-semibold text-[#0A2540]">{title}</h3>
        <p className="mt-2 text-slate-500">{description}</p>
    </div>
);

const IndustryExposurePage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    return (
        <div className="bg-white min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <button onClick={onBack} className="flex items-center text-slate-600 hover:text-blue-600 font-semibold mb-12 transition-colors">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    Back to Services
                </button>

                <div className="text-center">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0A2540]">Industry Exposure Module (Class 9–12)</h1>
                    <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
                        Practical exposure for students through NGO volunteering, interschool competitions, and company visits to build real-world skills.
                    </p>
                </div>

                <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {activities.map((activity) => (
                        <ActivityCard 
                            key={activity.title}
                            icon={activity.icon}
                            title={activity.title}
                            description={activity.description}
                        />
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <button className="inline-flex items-center justify-center px-8 py-3 text-lg font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 transition-transform hover:scale-105 transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                        Explore More
                    </button>
                </div>

            </div>
        </div>
    );
};

export default IndustryExposurePage;