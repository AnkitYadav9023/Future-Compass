import React from 'react';

// --- Type Definitions ---
interface Expert {
    name: string;
    specialty: string;
    bio: string;
    avatar: string;
}

// --- Data ---
const careerCounselors: Expert[] = [
    {
        name: 'Aarav Sharma',
        specialty: 'STEM & Engineering Careers',
        bio: 'With over 10 years of experience, Aarav helps students navigate the complex world of tech and engineering admissions.',
        avatar: 'https://avatar.iran.liara.run/public/boy?username=AaravSharma'
    },
    {
        name: 'Diya Mehta',
        specialty: 'Arts, Humanities & Design',
        bio: 'Diya is an expert in helping creative minds find their calling in non-traditional and artistic career paths.',
        avatar: 'https://avatar.iran.liara.run/public/girl?username=DiyaMehta'
    },
    {
        name: 'Rohan Joshi',
        specialty: 'Commerce & Business Studies',
        bio: 'Rohan specializes in guiding students towards top business schools and careers in finance and management.',
        avatar: 'https://avatar.iran.liara.run/public/boy?username=RohanJoshi'
    },
];

const psychiatrists: Expert[] = [
    {
        name: 'Dr. Anika Reddy',
        specialty: 'MD, Psychiatry - Student Mental Wellness',
        bio: 'Dr. Reddy focuses on helping students manage academic pressure, exam anxiety, and stress in a supportive environment.',
        avatar: 'https://avatar.iran.liara.run/public/girl?username=AnikaReddy'
    },
    {
        name: 'Dr. Sameer Khan',
        specialty: 'MD, Psychiatry - Adolescent Counseling',
        bio: 'Dr. Khan provides a safe space for students to discuss challenges and develop healthy coping mechanisms.',
        avatar: 'https://avatar.iran.liara.run/public/boy?username=SameerKhan'
    },
];

// --- UI Components ---
const ExpertCard: React.FC<{ expert: Expert; ctaText: string; isMentalHealth?: boolean }> = ({ expert, ctaText, isMentalHealth = false }) => (
    <div className={`bg-white rounded-xl border border-slate-200 shadow-lg p-6 flex flex-col text-center transition-transform hover:-translate-y-1.5`}>
        <img src={expert.avatar} alt={expert.name} className="w-28 h-28 rounded-full mx-auto mb-4 bg-slate-100 p-2 shadow-inner" />
        <div className="flex-grow">
            <h3 className="font-bold text-xl text-[#0A2540]">{expert.name}</h3>
            <p className={`font-semibold ${isMentalHealth ? 'text-green-700' : 'text-blue-700'} text-sm`}>{expert.specialty}</p>
            <p className="text-slate-500 text-sm mt-3">{expert.bio}</p>
        </div>
        <button 
            onClick={() => alert(`Booking a session with ${expert.name}...`)}
            className={`mt-4 w-full font-semibold py-2.5 px-4 rounded-lg transition-colors ${
                isMentalHealth 
                ? 'bg-green-600 hover:bg-green-700 text-white' 
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}>
            {ctaText}
        </button>
    </div>
);


const ConnectExpertsPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                 <button onClick={onBack} className="flex items-center text-slate-600 hover:text-blue-600 font-semibold mb-8 transition-colors">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    Back to Services
                </button>

                <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-[#0A2540]">Connect with Our Experts</h1>
                    <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
                        Whether you need guidance on your career path or support for your mental well-being, our certified professionals are here to help.
                    </p>
                </div>

                {/* Career Counselors Section */}
                <div className="mt-20">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-[#0A2540]">Career Counselors</h2>
                        <p className="mt-2 text-slate-500">Get strategic advice to achieve your academic and professional goals.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {careerCounselors.map(c => <ExpertCard key={c.name} expert={c} ctaText="Book a Consultation" />)}
                    </div>
                </div>

                {/* Mental Health Support Section */}
                <div className="mt-24">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-[#0A2540]">Mental Health Support</h2>
                        <p className="mt-2 text-slate-500">Confidential and compassionate support from qualified psychiatrists.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {psychiatrists.map(p => <ExpertCard key={p.name} expert={p} ctaText="Schedule a Confidential Session" isMentalHealth={true} />)}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConnectExpertsPage;
