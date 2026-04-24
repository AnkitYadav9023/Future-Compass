import React, { useState } from 'react';

// --- Data ---
const educationSchemes = [
    {
        name: "National Education Policy (NEP) 2020",
        description: "A comprehensive framework to transform India's education sector, focusing on flexibility, multidisciplinary studies, and skill development.",
        link: "https://www.education.gov.in/nep/"
    },
    {
        name: "Samagra Shiksha Abhiyan",
        description: "An integrated scheme for school education extending from pre-school to class 12 to ensure inclusive and equitable quality education.",
        link: "https://samagra.education.gov.in/"
    },
    {
        name: "PM Schools for Rising India (PM SHRI)",
        description: "A scheme to upgrade over 14,500 schools with modern infrastructure, smart classrooms, and a focus on holistic development.",
        link: "https://pmshrischools.education.gov.in/"
    }
];

const scholarships = [
    {
        name: "National Scholarship Portal (NSP)",
        description: "A one-stop platform for applying to various scholarship schemes offered by Central Government, State Governments, and UGC.",
        link: "https://scholarships.gov.in/"
    },
    {
        name: "PM YASASVI Scheme",
        description: "A scholarship scheme for meritorious students from OBC, EBC, and DNT categories for studying in top schools.",
        link: "https://yet.nta.ac.in/"
    },
    {
        name: "PRAGATI & SAKSHAM Scholarship Scheme",
        description: "AICTE schemes to provide financial assistance for advancing technical education to girl students and specially-abled students, available on NSP.",
        link: "https://scholarships.gov.in/"
    }
];

const loans = [
    {
        name: "Vidya Lakshmi Portal",
        description: "A single window portal for students to access information and apply for educational loans provided by various banks.",
        link: "https://www.vidyalakshmi.co.in/"
    },
    {
        name: "Credit Guarantee Fund Scheme for Education Loans (CGFSEL)",
        description: "Provides a guarantee for education loans availed by students from banks, encouraging collateral-free lending.",
        link: "https://www.ncgtc.in/en/products-and-services/cgfsel"
    },
    {
        name: "Central Sector Interest Subsidy (CSIS)",
        description: "Provides full interest subsidy during the moratorium period on loans for students from economically weaker sections.",
        link: "https://www.education.gov.in/en/csis"
    }
];

const SchemeCard: React.FC<{ name: string, description: string, link: string }> = ({ name, description, link }) => (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-md flex flex-col">
        <h3 className="text-xl font-bold text-blue-800 flex-grow">{name}</h3>
        <p className="mt-2 text-slate-600 flex-grow">{description}</p>
        <a href={link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:text-blue-800 self-start">
            Learn More &rarr;
        </a>
    </div>
);

const NationalEducationInitiativePage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [activeTab, setActiveTab] = useState<'education' | 'scholarship' | 'loan'>('education');

    const renderContent = () => {
        let schemes;
        switch (activeTab) {
            case 'education':
                schemes = educationSchemes;
                break;
            case 'scholarship':
                schemes = scholarships;
                break;
            case 'loan':
                schemes = loans;
                break;
            default:
                schemes = [];
        }
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {schemes.map(scheme => <SchemeCard key={scheme.name} {...scheme} />)}
            </div>
        );
    };
    
    const getTabClass = (tabName: 'education' | 'scholarship' | 'loan') => {
        return `px-6 py-3 font-semibold rounded-lg transition-colors text-lg ${
            activeTab === tabName
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100'
        }`;
    };

    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <button onClick={onBack} className="flex items-center text-slate-600 hover:text-blue-600 font-semibold mb-12 transition-colors">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    Back to Services
                </button>

                <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-[#0A2540]">National Education Initiatives</h1>
                    <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
                        Discover key government schemes for education, scholarships, and loans to support your academic journey.
                    </p>
                </div>

                <div className="mt-16 flex justify-center gap-4 mb-12">
                    <button onClick={() => setActiveTab('education')} className={getTabClass('education')}>
                        Education Schemes
                    </button>
                    <button onClick={() => setActiveTab('scholarship')} className={getTabClass('scholarship')}>
                        Scholarships
                    </button>
                    <button onClick={() => setActiveTab('loan')} className={getTabClass('loan')}>
                        Education Loans
                    </button>
                </div>

                <div>
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default NationalEducationInitiativePage;