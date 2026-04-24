import React from 'react';

const services = [
    {
        title: 'Entrance Exam Preparation',
        description: 'Comprehensive preparation for JEE, NEET, CLAT, and other competitive exams with expert mentorship and personalized study plans.',
    },
    {
        title: 'Find Your College',
        description: 'Discover the perfect college match based on your interests, scores, and career goals. Get insights into admissions, fees, and placement records.',
    },
    {
        title: 'Parents Counseling',
        description: 'Bridge the gap between student aspirations and parental expectations through collaborative counseling sessions and family guidance.',
    },
     {
        title: 'Course Recommendation',
        description: 'AI-powered course suggestions based on your aptitude, interests, and market trends. Make informed decisions about your academic future.',
    },
    {
        title: 'Connect with Experts',
        description: 'Access to certified educational psychologists and career experts for mental health support and professional guidance during crucial academic phases.',
    }
];

const CareerCounselorPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <button onClick={onBack} className="flex items-center text-slate-600 hover:text-blue-600 font-semibold mb-12 transition-colors">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    Back to Home
                </button>

                <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-[#0A2540]">Our Counseling Services</h1>
                    <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
                        We offer a comprehensive suite of services designed to guide students at every step of their educational and career journey.
                    </p>
                </div>

                <div className="mt-16 max-w-4xl mx-auto space-y-8">
                    {services.map((service, index) => (
                        <div key={index} className="bg-white p-8 rounded-xl border border-slate-200 shadow-md transform hover:-translate-y-1 transition-transform">
                            <h2 className="text-2xl font-bold text-blue-700">{service.title}</h2>
                            <p className="mt-2 text-slate-600 leading-relaxed">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CareerCounselorPage;
