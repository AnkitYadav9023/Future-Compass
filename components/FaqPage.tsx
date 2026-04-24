import React, { useState } from 'react';

const faqData = [
    {
        question: "Why is career counseling important after Class 10?",
        answer: "After Class 10, students face their first major academic choice: selecting a stream (Science, Commerce, Arts). This decision significantly influences future career options. Career counseling helps students understand their own aptitude, interests, and personality to make an informed choice that aligns with their long-term goals, preventing career dissatisfaction later."
    },
    {
        question: "I'm confused about which stream to choose. How can Future Compass help?",
        answer: "We use a multi-faceted approach. First, our AI-powered interest quiz helps you identify your core strengths and inclinations. Based on this, we provide detailed information about each stream and the career paths they open up. You can also connect with our expert counselors for a one-on-one session to discuss your specific situation and get personalized advice."
    },
    {
        question: "How do I know which entrance exam to prepare for?",
        answer: "The right entrance exam depends entirely on your chosen career path and course. Our 'Entrance Exam Guide' service allows you to filter exams based on your stream and interests. It provides detailed information on eligibility, syllabus, and top colleges, helping you target the right exams for your goals (e.g., JEE for Engineering, NEET for Medical, CLAT for Law)."
    },
    {
        question: "What if my parents and I have different career expectations for me?",
        answer: "This is a very common challenge. Our 'Parents Counseling' service is designed specifically for this. We facilitate a constructive conversation between you and your parents, mediated by a professional counselor. The goal is to align expectations by exploring viable career options that satisfy both your interests and your parents' concerns."
    },
    {
        question: "Are the counselors at Future Compass certified?",
        answer: "Yes, absolutely. We have a team of highly qualified and experienced professionals. Our career counselors are certified experts in educational guidance, and our mental health experts are licensed psychiatrists. We ensure you receive credible and professional support."
    }
];

const FaqItem: React.FC<{ q: string; a: string; isOpen: boolean; onClick: () => void }> = ({ q, a, isOpen, onClick }) => {
    return (
        <div className="border-b border-slate-200">
            <button onClick={onClick} className="w-full text-left flex justify-between items-center py-5">
                <h3 className="text-lg font-semibold text-slate-800">{q}</h3>
                <svg className={`w-6 h-6 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                 <p className="pb-5 pr-6 text-slate-600 leading-relaxed">{a}</p>
            </div>
        </div>
    );
};

const FaqPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleClick = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="bg-white min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <button onClick={onBack} className="flex items-center text-slate-600 hover:text-blue-600 font-semibold mb-12 transition-colors">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    Back to Home
                </button>

                 <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-[#0A2540]">Frequently Asked Questions</h1>
                    <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
                        Find answers to common questions about career guidance and our services.
                    </p>
                </div>

                <div className="mt-16 max-w-4xl mx-auto">
                    {faqData.map((faq, index) => (
                        <FaqItem 
                            key={index} 
                            q={faq.question} 
                            a={faq.answer} 
                            isOpen={openIndex === index}
                            onClick={() => handleClick(index)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FaqPage;
