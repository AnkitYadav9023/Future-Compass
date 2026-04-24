import React, { useState, useEffect } from 'react';
import { Type } from "@google/genai";

const streams = ['Science', 'Arts', 'Commerce'];
const interests = ['Engineering', 'Medical', 'Professor', 'Sports', 'Cinema', 'Physical'];

// --- Type Definitions for API Response ---
interface Resource {
    name: string;
    url: string;
}

interface Exam {
    examName: string;
    abbreviation: string;
    conductingBody: string;
    eligibility: string;
    subjects: string[];
    topColleges: string[];
    resources: Resource[];
}

interface ExamResponse {
    isValidCombination: boolean;
    reasoning?: string;
    exams?: Exam[];
}

// --- UI Components ---

const SelectInput: React.FC<{
    label: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    options: string[];
    placeholder: string;
}> = ({ label, value, onChange, options, placeholder }) => (
    <div className="w-full">
        <label htmlFor={label} className="block text-lg font-bold text-[#0A2540] mb-3">{label}</label>
        <div className="relative">
            <select
                id={label}
                value={value}
                onChange={onChange}
                className="w-full appearance-none bg-white border border-slate-300 text-slate-700 py-3 px-4 pr-8 rounded-lg leading-tight focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
            >
                <option value="" disabled>{placeholder}</option>
                {options.map(option => (
                    <option key={option} value={option}>{option}</option>
                ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-700">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
        </div>
    </div>
);

const ExamCard: React.FC<{ exam: Exam }> = ({ exam }) => (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
        <div className="p-6 bg-slate-50 border-b border-slate-200">
            <h3 className="text-xl font-bold text-blue-700">{exam.examName} ({exam.abbreviation})</h3>
            <p className="text-sm text-slate-500 mt-1">Conducted by: {exam.conductingBody}</p>
        </div>
        <div className="p-6 space-y-6">
            <div>
                <h4 className="font-semibold text-slate-800 mb-2">Eligibility Criteria</h4>
                <p className="text-slate-600">{exam.eligibility}</p>
            </div>
            <div>
                <h4 className="font-semibold text-slate-800 mb-2">Key Subjects</h4>
                <ul className="list-disc list-inside space-y-1 text-slate-600">
                    {exam.subjects.map(subject => <li key={subject}>{subject}</li>)}
                </ul>
            </div>
            <div>
                <h4 className="font-semibold text-slate-800 mb-2">Top Colleges Accepting Scores</h4>
                <ul className="list-disc list-inside space-y-1 text-slate-600">
                     {exam.topColleges.map(college => <li key={college}>{college}</li>)}
                </ul>
            </div>
             <div>
                <h4 className="font-semibold text-slate-800 mb-2">Top Preparation Resources</h4>
                <ul className="list-disc list-inside space-y-1 text-slate-600">
                    {exam.resources && exam.resources.map(resource => (
                        <li key={resource.name}>
                            <a href={resource.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline hover:text-blue-800 transition-colors">
                                {resource.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </div>
);


const EntranceExamPrepPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [selectedStream, setSelectedStream] = useState<string>('');
    const [selectedInterest, setSelectedInterest] = useState<string>('');
    const [examInfo, setExamInfo] = useState<ExamResponse | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchExamInfo = async () => {
            if (selectedStream && selectedInterest) {
                setLoading(true);
                setError(null);
                setExamInfo(null);
                try {
                    const prompt = `Based on the stream '${selectedStream}' and career interest '${selectedInterest}', provide relevant entrance exams in India. For each exam, also suggest top online resources (like official websites, popular prep platforms), including their names and valid URLs.`;
                    const resp = await fetch('/api/genai/generate', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            model: 'gemini-2.5-flash',
                            prompt,
                            responseSchema: {
                                type: Type.OBJECT,
                                properties: {
                                    isValidCombination: { type: Type.BOOLEAN },
                                    reasoning: { type: Type.STRING, nullable: true },
                                    exams: {
                                        type: Type.ARRAY,
                                        nullable: true,
                                        items: {
                                            type: Type.OBJECT,
                                            properties: {
                                                examName: { type: Type.STRING },
                                                abbreviation: { type: Type.STRING },
                                                conductingBody: { type: Type.STRING },
                                                eligibility: { type: Type.STRING },
                                                subjects: { type: Type.ARRAY, items: { type: Type.STRING } },
                                                topColleges: { type: Type.ARRAY, items: { type: Type.STRING } },
                                                resources: {
                                                    type: Type.ARRAY,
                                                    items: {
                                                        type: Type.OBJECT,
                                                        properties: {
                                                            name: { type: Type.STRING },
                                                            url: { type: Type.STRING }
                                                        }
                                                    }
                                                }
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
                    setExamInfo(data);

                } catch (err) {
                    setError('Failed to fetch information. The AI may be unable to process this combination. Please try different selections.');
                    console.error(err);
                } finally {
                    setLoading(false);
                }
            }
        };

        fetchExamInfo();
    }, [selectedStream, selectedInterest]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <button onClick={onBack} className="flex items-center text-slate-600 hover:text-blue-600 font-semibold mb-8 transition-colors">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                Back to Services
            </button>
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-[#0A2540]">Entrance Exam Guide</h1>
                <p className="mt-4 text-lg text-slate-600">Select your stream and interest to find the right exams for you.</p>
            </div>

            <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <SelectInput 
                        label="1. Select Your Stream"
                        value={selectedStream}
                        onChange={(e) => setSelectedStream(e.target.value)}
                        options={streams}
                        placeholder="-- Choose a stream --"
                   />
                   <SelectInput 
                        label="2. Select Your Interest"
                        value={selectedInterest}
                        onChange={(e) => setSelectedInterest(e.target.value)}
                        options={interests}
                        placeholder="-- Choose an interest --"
                   />
                </div>
            </div>
            
            <div className="mt-12 max-w-4xl mx-auto">
                {loading && (
                    <div className="flex flex-col items-center text-center p-8">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                        <p className="mt-4 text-slate-600 font-semibold">Finding the best exams for you...</p>
                    </div>
                )}
                {error && <div className="text-center text-red-600 bg-red-100 p-4 rounded-lg font-medium">{error}</div>}
                
                {examInfo && (
                    <div className="space-y-8">
                        {!examInfo.isValidCombination && examInfo.reasoning && (
                             <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg">
                                <h3 className="font-bold text-yellow-800">Note on Your Selection</h3>
                                <p className="text-yellow-700 mt-2">{examInfo.reasoning}</p>
                            </div>
                        )}
                        {examInfo.isValidCombination && examInfo.exams && (
                             <>
                                <h2 className="text-3xl font-bold text-center text-[#0A2540]">Your Recommended Exams</h2>
                                <div className="space-y-8">
                                    {examInfo.exams.map((exam) => <ExamCard key={exam.abbreviation} exam={exam} />)}
                                </div>
                             </>
                        )}
                    </div>
                )}

                 {!loading && !examInfo && (!selectedStream || !selectedInterest) && (
                    <div className="text-center p-8 bg-slate-50 rounded-lg mt-12">
                        <p className="text-slate-500 text-lg">Please make a selection in both dropdowns to see recommendations.</p>
                    </div>
                 )}
            </div>
        </div>
    );
};

export default EntranceExamPrepPage;