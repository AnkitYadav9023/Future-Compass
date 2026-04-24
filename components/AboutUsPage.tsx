import React from 'react';

const AboutUsPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    return (
        <div className="bg-white min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <button onClick={onBack} className="flex items-center text-slate-600 hover:text-blue-600 font-semibold mb-12 transition-colors">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    Back to Home
                </button>

                <div className="text-center">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0A2540]">About Future Compass</h1>
                    <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
                        Your trusted partner in navigating the journey from classroom to career.
                    </p>
                </div>

                <div className="mt-20 space-y-16">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-blue-700 mb-4">Our Mission</h2>
                            <p className="text-slate-600 text-lg leading-relaxed">
                                To empower every student with personalized, data-driven guidance, helping them discover their unique potential and make informed decisions about their academic and professional future. We aim to bridge the information gap and make expert career counseling accessible to all.
                            </p>
                        </div>
                        <div className="flex justify-center">
                             <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=500&auto=format&fit=crop" alt="Mission" className="rounded-xl shadow-2xl" />
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                         <div className="flex justify-center md:order-last">
                             <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=500&auto=format&fit=crop" alt="Vision" className="rounded-xl shadow-2xl" />
                        </div>
                        <div className="md:order-first">
                            <h2 className="text-3xl font-bold text-blue-700 mb-4">Our Vision</h2>
                            <p className="text-slate-600 text-lg leading-relaxed">
                                We envision a world where every student has the clarity and confidence to pursue a career that aligns with their passions and strengths. Future Compass strives to be the most trusted platform for career exploration and planning globally.
                            </p>
                        </div>
                    </div>

                     <div className="text-center bg-slate-50 p-12 rounded-2xl border border-slate-200">
                        <h2 className="text-3xl font-bold text-[#0A2540] mb-4">Our Approach</h2>
                        <p className="text-slate-600 text-lg max-w-4xl mx-auto leading-relaxed">
                            We combine cutting-edge AI technology with the expertise of seasoned career counselors and psychiatrists. Our platform offers a holistic suite of tools—from interest-based quizzes and college finders to direct connections with experts—ensuring a comprehensive support system for students and parents at every crucial stage of their educational journey.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutUsPage;
