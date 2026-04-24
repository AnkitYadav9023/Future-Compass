import React, { useState } from 'react';
import { Type } from "@google/genai";

const subjects = ['Mathematics', 'Science', 'Social Studies', 'English', 'Hindi', 'Computer Science', 'Art', 'Music'];

interface CareerPath {
    pathName: string;
    description: string;
    requiredSubjects: string[];
    potentialJobs: string[];
}

const Class10Page: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
    const [careerPaths, setCareerPaths] = useState<CareerPath[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubjectToggle = (subject: string) => {
        setSelectedSubjects(prev =>
            prev.includes(subject) ? prev.filter(s => s !== subject) : [...prev, subject]
        );
    };

    const findCareerPaths = async () => {
        if (selectedSubjects.length === 0) {
            setError("Please select at least one subject.");
            return;
        }
        setLoading(true);
        setError(null);
        setCareerPaths([]);

        try {
            const prompt = `A Class 10 student enjoys these subjects: ${selectedSubjects.join(', ')}. Suggest 5 diverse career paths. For each path, provide a brief description, required subjects in Class 11/12, and some potential job roles.`;
            
            const resp = await fetch('/api/genai/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: 'gemini-2.5-flash',
                    prompt,
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            paths: {
                                type: Type.ARRAY,
                                items: {
                                    type: Type.OBJECT,
                                    properties: {
                                        pathName: { type: Type.STRING },
                                        description: { type: Type.STRING },
                                        requiredSubjects: { type: Type.ARRAY, items: { type: Type.STRING } },
                                        potentialJobs: { type: Type.ARRAY, items: { type: Type.STRING } }
                                    }
                                }
                            }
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
            setCareerPaths(data.paths || []);
        } catch (err) {
            setError("Could not fetch career paths. Please try again.");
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
                    Back to Home
                </button>
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-[#0A2540]">Career Paths After Class 10</h1>
                    <p className="mt-4 text-lg text-slate-600">Select your favorite subjects to explore potential career directions.</p>
                </div>

                <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl border border-slate-200 shadow-lg">
                    <h2 className="text-xl font-bold text-slate-800 mb-4">What subjects do you enjoy the most?</h2>
                    <div className="flex flex-wrap gap-4 mb-6">
                        {subjects.map(subject => (
                            <button
                                key={subject}
                                onClick={() => handleSubjectToggle(subject)}
                                className={`px-4 py-2 rounded-full font-semibold border-2 transition-colors ${
                                    selectedSubjects.includes(subject) 
                                    ? 'bg-blue-600 text-white border-blue-600' 
                                    : 'bg-white text-slate-700 border-slate-300 hover:border-blue-500'
                                }`}
                            >
                                {subject}
                            </button>
                        ))}
                    </div>
                    <button onClick={findCareerPaths} disabled={loading} className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition-colors disabled:bg-slate-400">
                        {loading ? 'Exploring...' : 'Find My Path'}
                    </button>
                </div>

                 <div className="mt-12">
                    {loading && (
                        <div className="flex flex-col items-center text-center p-8">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
                            <p className="mt-4 text-slate-600 font-semibold">Generating career ideas...</p>
                        </div>
                    )}
                    {error && <div className="text-center text-red-600 bg-red-100 p-4 rounded-lg font-medium max-w-4xl mx-auto">{error}</div>}
                    
                    {careerPaths.length > 0 && (
                         <div className="space-y-8 max-w-4xl mx-auto">
                            <h2 className="text-3xl font-bold text-center text-[#0A2540]">Your Suggested Career Paths</h2>
                            {careerPaths.map(path => (
                                <div key={path.pathName} className="bg-white rounded-xl border border-slate-200 shadow-md p-6">
                                    <h3 className="text-2xl font-bold text-blue-800">{path.pathName}</h3>
                                    <p className="text-slate-600 mt-2">{path.description}</p>
                                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <h4 className="font-semibold text-slate-800 mb-1">Required Subjects (11 & 12)</h4>
                                            <ul className="list-disc list-inside text-slate-500">
                                                {path.requiredSubjects.map(s => <li key={s}>{s}</li>)}
                                            </ul>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-slate-800 mb-1">Potential Job Roles</h4>
                                            <ul className="list-disc list-inside text-slate-500">
                                                {path.potentialJobs.map(job => <li key={job}>{job}</li>)}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Class10Page;
