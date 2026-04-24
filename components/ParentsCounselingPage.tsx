import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";

// --- Type Definitions ---
interface CareerInfo {
    careerField: string;
    scope: string;
    specializations: string[];
    entranceExams: string[];
    requiredSubjects: string[];
}

const counselors = [
    { name: 'Dr. Anjali Sharma', specialty: 'Child Psychology & Career Pathing', avatar: 'https://avatar.iran.liara.run/public/girl?username=AnjaliSharma' },
    { name: 'Mr. Rohan Verma', specialty: 'STEM Careers & University Admissions', avatar: 'https://avatar.iran.liara.run/public/boy?username=RohanVerma' },
    { name: 'Mrs. Priya Desai', specialty: 'Arts, Humanities & Non-Traditional Careers', avatar: 'https://avatar.iran.liara.run/public/girl?username=PriyaDesai' },
];

// --- UI Components ---
const CounselorCard: React.FC<{ name: string; specialty: string; avatar: string; }> = ({ name, specialty, avatar }) => (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center">
        <img src={avatar} alt={name} className="w-24 h-24 rounded-full mx-auto mb-4 bg-slate-200" />
        <h3 className="font-bold text-lg text-[#0A2540]">{name}</h3>
        <p className="text-slate-500 text-sm">{specialty}</p>
        <button 
            onClick={() => alert(`Booking a session with ${name}...`)}
            className="mt-4 w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
            Book a Session
        </button>
    </div>
);

const CareerInfoCard: React.FC<{ info: CareerInfo }> = ({ info }) => (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-8 mt-8 animate-fade-in">
        <h2 className="text-3xl font-bold text-blue-800 mb-6">Insights for: {info.careerField}</h2>
        <div className="space-y-6">
            <div>
                <h3 className="font-semibold text-lg text-slate-800">Career Scope</h3>
                <p className="text-slate-600 mt-1">{info.scope}</p>
            </div>
            <div>
                <h3 className="font-semibold text-lg text-slate-800">Potential Specializations</h3>
                <ul className="list-disc list-inside mt-1 text-slate-600 space-y-1">
                    {info.specializations.map(spec => <li key={spec}>{spec}</li>)}
                </ul>
            </div>
             <div>
                <h3 className="font-semibold text-lg text-slate-800">Relevant Entrance Exams</h3>
                <ul className="list-disc list-inside mt-1 text-slate-600 space-y-1">
                    {info.entranceExams.map(exam => <li key={exam}>{exam}</li>)}
                </ul>
            </div>
             <div>
                <h3 className="font-semibold text-lg text-slate-800">Key Subjects/Streams Required</h3>
                <ul className="list-disc list-inside mt-1 text-slate-600 space-y-1">
                    {info.requiredSubjects.map(sub => <li key={sub}>{sub}</li>)}
                </ul>
            </div>
        </div>
    </div>
);

const ParentsCounselingPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [careerInfo, setCareerInfo] = useState<CareerInfo | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchTerm.trim()) {
            setError("Please enter a career field to search.");
            return;
        }
        
        setLoading(true);
        setError(null);
        setCareerInfo(null);

        try {
            const prompt = `Provide a detailed overview for a parent whose child is interested in the career field of "${searchTerm}". Include the career scope, potential specializations, relevant entrance exams in India, and the key subjects or academic streams required.`;
            const resp = await fetch('/api/genai/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: 'gemini-2.5-flash',
                    prompt,
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            careerField: { type: Type.STRING },
                            scope: { type: Type.STRING },
                            specializations: { type: Type.ARRAY, items: { type: Type.STRING } },
                            entranceExams: { type: Type.ARRAY, items: { type: Type.STRING } },
                            requiredSubjects: { type: Type.ARRAY, items: { type: Type.STRING } }
                        }
                    }
                })
            });
            if (!resp.ok) {
                const err = await resp.json().catch(() => ({}));
                throw new Error(err?.error || 'Server error');
            }
            const json = await resp.json();
            const data = json.text ? JSON.parse(json.text) : {};
            setCareerInfo(data);
        } catch (err) {
            setError("Sorry, we couldn't fetch the information for that field. Please try a different or broader term.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                 <button onClick={onBack} className="flex items-center text-slate-600 hover:text-blue-600 font-semibold mb-8 transition-colors">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    Back to Services
                </button>

                <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-[#0A2540]">Parents Counseling</h1>
                    <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
                        Empowering you to support your child's journey with expert guidance and valuable insights.
                    </p>
                </div>
                
                {/* Career Explorer Section */}
                <div className="mt-16 max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-xl">
                     <h2 className="text-3xl font-bold text-center text-[#0A2540] mb-2">Child's Career Explorer</h2>
                     <p className="text-center text-slate-600 mb-8">Enter a field of interest (e.g., "Biotechnology", "Graphic Design") to understand its potential.</p>
                     <form onSubmit={handleSearch}>
                        <div className="flex flex-col sm:flex-row gap-4">
                             <input 
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="E.g., 'Artificial Intelligence'"
                                className="flex-grow w-full px-5 py-3 text-lg text-slate-900 placeholder:text-slate-400 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-shadow"
                            />
                            <button type="submit" disabled={loading} className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-slate-400">
                                {loading ? 'Searching...' : 'Explore'}
                            </button>
                        </div>
                     </form>
                </div>
                
                <div className="mt-8 max-w-4xl mx-auto">
                    {loading && (
                        <div className="flex flex-col items-center text-center p-8">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                            <p className="mt-4 text-slate-600 font-semibold">Gathering insights...</p>
                        </div>
                    )}
                    {error && <div className="text-center text-red-600 bg-red-100 p-4 rounded-lg font-medium">{error}</div>}
                    {careerInfo && <CareerInfoCard info={careerInfo} />}
                </div>

                {/* Meet our Counselors Section */}
                <div className="mt-20">
                    <h2 className="text-3xl font-bold text-center text-[#0A2540] mb-10">Meet Our Expert Counselors</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {counselors.map(c => <CounselorCard key={c.name} {...c} />)}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ParentsCounselingPage;