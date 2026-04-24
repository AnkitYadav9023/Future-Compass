import React, { useState, useEffect } from 'react';
import { Type } from "@google/genai";

const streams = ['Science (PCM)', 'Science (PCB)', 'Commerce', 'Arts/Humanities'];

interface CareerOption {
    careerField: string;
    description: string;
    topCourses: string[];
    entranceExams: string[];
}

const Class1112Page: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [selectedStream, setSelectedStream] = useState('');
    const [careerOptions, setCareerOptions] = useState<CareerOption[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const findCareerOptions = async () => {
        if (!selectedStream) {
            setError("Please select a stream.");
            return;
        }
        setLoading(true);
        setError(null);
        setCareerOptions([]);

        try {
            const prompt = `For a Class 12 student from the ${selectedStream} stream, suggest 5 suitable career paths after 12th grade. For each path, describe it, list top undergraduate courses, and mention key entrance exams in India.`;
            
            const resp = await fetch('/api/genai/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: 'gemini-2.5-flash',
                    prompt,
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            options: {
                                type: Type.ARRAY,
                                items: {
                                    type: Type.OBJECT,
                                    properties: {
                                        careerField: { type: Type.STRING },
                                        description: { type: Type.STRING },
                                        topCourses: { type: Type.ARRAY, items: { type: Type.STRING } },
                                        entranceExams: { type: Type.ARRAY, items: { type: Type.STRING } }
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
            setCareerOptions(data.options || []);
        } catch (err) {
            setError("Could not fetch career options. Please try again.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };
    
    useEffect(() => {
        if(selectedStream) {
            findCareerOptions();
        }
    }, [selectedStream]);

    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <button onClick={onBack} className="flex items-center text-slate-600 hover:text-blue-600 font-semibold mb-8 transition-colors">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    Back to Home
                </button>
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-[#0A2540]">Career Paths After Class 11 & 12</h1>
                    <p className="mt-4 text-lg text-slate-600">Select your academic stream to discover your future possibilities.</p>
                </div>

                <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl border border-slate-200 shadow-lg">
                    <label htmlFor="stream-select" className="block text-xl font-bold text-slate-800 mb-4 text-center">Select Your Stream</label>
                    <select
                        id="stream-select"
                        value={selectedStream}
                        onChange={(e) => setSelectedStream(e.target.value)}
                        className="w-full appearance-none bg-white border border-slate-300 text-slate-700 py-3 px-4 pr-8 rounded-lg text-lg focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    >
                        <option value="" disabled>-- Choose your stream --</option>
                        {streams.map(stream => (
                            <option key={stream} value={stream}>{stream}</option>
                        ))}
                    </select>
                </div>

                <div className="mt-12">
                    {loading && (
                        <div className="flex flex-col items-center text-center p-8">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                            <p className="mt-4 text-slate-600 font-semibold">Discovering your options...</p>
                        </div>
                    )}
                    {error && <div className="text-center text-red-600 bg-red-100 p-4 rounded-lg font-medium max-w-4xl mx-auto">{error}</div>}
                    
                    {careerOptions.length > 0 && (
                         <div className="space-y-8 max-w-4xl mx-auto">
                            <h2 className="text-3xl font-bold text-center text-[#0A2540]">Career Options for {selectedStream}</h2>
                            {careerOptions.map(option => (
                                <div key={option.careerField} className="bg-white rounded-xl border border-slate-200 shadow-md p-6">
                                    <h3 className="text-2xl font-bold text-blue-800">{option.careerField}</h3>
                                    <p className="text-slate-600 mt-2">{option.description}</p>
                                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <h4 className="font-semibold text-slate-800 mb-1">Top Undergraduate Courses</h4>
                                            <ul className="list-disc list-inside text-slate-500">
                                                {option.topCourses.map(c => <li key={c}>{c}</li>)}
                                            </ul>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-slate-800 mb-1">Key Entrance Exams</h4>
                                            <ul className="list-disc list-inside text-slate-500">
                                                {option.entranceExams.map(exam => <li key={exam}>{exam}</li>)}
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

export default Class1112Page;
