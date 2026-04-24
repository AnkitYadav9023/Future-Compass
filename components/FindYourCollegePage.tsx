import React, { useState, useEffect } from 'react';
import { GoogleGenAI, Type } from "@google/genai";

// Data for Indian States and Districts (abbreviated for brevity)
const indianStates: { [key: string]: string[] } = {
    'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Guntur'],
    'Arunachal Pradesh': ['Itanagar', 'Tawang'],
    'Assam': ['Guwahati', 'Dibrugarh', 'Silchar'],
    'Bihar': ['Patna', 'Gaya', 'Muzaffarpur'],
    'Chhattisgarh': ['Raipur', 'Bhilai', 'Bilaspur'],
    'Goa': ['North Goa', 'South Goa'],
    'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara'],
    'Haryana': ['Faridabad', 'Gurugram', 'Panipat'],
    'Himachal Pradesh': ['Shimla', 'Manali', 'Dharamshala'],
    'Jharkhand': ['Ranchi', 'Jamshedpur', 'Dhanbad'],
    'Karnataka': ['Bengaluru', 'Mysuru', 'Mangaluru'],
    'Kerala': ['Thiruvananthapuram', 'Kochi', 'Kozhikode'],
    'Madhya Pradesh': ['Indore', 'Bhopal', 'Jabalpur'],
    'Maharashtra': ['Mumbai', 'Pune', 'Nagpur'],
    'Manipur': ['Imphal'],
    'Meghalaya': ['Shillong'],
    'Mizoram': ['Aizawl'],
    'Nagaland': ['Kohima', 'Dimapur'],
    'Odisha': ['Bhubaneswar', 'Cuttack', 'Rourkela'],
    'Punjab': ['Ludhiana', 'Amritsar', 'Jalandhar'],
    'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur'],
    'Sikkim': ['Gangtok'],
    'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai'],
    'Telangana': ['Hyderabad', 'Warangal', 'Nizamabad'],
    'Tripura': ['Agartala'],
    'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Ghaziabad'],
    'Uttarakhand': ['Dehradun', 'Haridwar', 'Nainital'],
    'West Bengal': ['Kolkata', 'Asansol', 'Siliguri'],
};

// --- Type Definitions for API Response ---
interface Course {
    name: string;
    annualFee: string;
}
interface College {
    collegeName: string;
    address: string;
    availableCourses: Course[];
    nirfRanking: string;
    scholarshipStatus: string;
}

// --- UI Components ---
const SelectInput: React.FC<{
    label: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    options: string[];
    placeholder: string;
    disabled?: boolean;
}> = ({ label, value, onChange, options, placeholder, disabled = false }) => (
    <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
        <select value={value} onChange={onChange} disabled={disabled} className="w-full bg-white border border-slate-300 text-slate-700 py-2 px-3 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-slate-50">
            <option value="" disabled>{placeholder}</option>
            {options.map(option => <option key={option} value={option}>{option}</option>)}
        </select>
    </div>
);

const CollegeCard: React.FC<{ college: College }> = ({ college }) => (
    <div className="bg-white rounded-xl border border-slate-200 shadow-md overflow-hidden transition-shadow hover:shadow-lg">
        <div className="p-6">
            <h3 className="text-2xl font-bold text-blue-800">{college.collegeName}</h3>
            <p className="text-slate-500 mt-1">{college.address}</p>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div className="bg-slate-100 p-3 rounded-lg">
                    <p className="font-semibold text-slate-800">NIRF Ranking</p>
                    <p className="text-slate-600">{college.nirfRanking || 'N/A'}</p>
                </div>
                <div className="bg-slate-100 p-3 rounded-lg">
                    <p className="font-semibold text-slate-800">Scholarships</p>
                    <p className="text-slate-600">{college.scholarshipStatus}</p>
                </div>
            </div>
            <div className="mt-4">
                <h4 className="font-semibold text-slate-800 mb-2">Courses & Fees</h4>
                <ul className="space-y-2">
                    {college.availableCourses.map(course => (
                        <li key={course.name} className="flex justify-between items-center bg-white border p-3 rounded-md">
                            <span className="text-slate-700">{course.name}</span>
                            <span className="font-semibold text-blue-700">{course.annualFee}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </div>
);

const FindYourCollegePage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [selectedState, setSelectedState] = useState('');
    const [selectedDistrict, setSelectedDistrict] = useState('');
    const [districts, setDistricts] = useState<string[]>([]);
    const [colleges, setColleges] = useState<College[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (selectedState) {
            setDistricts(indianStates[selectedState] || []);
            setSelectedDistrict('');
        } else {
            setDistricts([]);
        }
    }, [selectedState]);

    const fetchColleges = async (prompt: string) => {
        setLoading(true);
        setError(null);
        setColleges([]);
        try {
            const resp = await fetch('/api/genai/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: 'gemini-2.5-flash',
                    prompt,
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            colleges: {
                                type: Type.ARRAY,
                                items: {
                                    type: Type.OBJECT,
                                    properties: {
                                        collegeName: { type: Type.STRING },
                                        address: { type: Type.STRING },
                                        availableCourses: {
                                            type: Type.ARRAY,
                                            items: {
                                                type: Type.OBJECT,
                                                properties: {
                                                    name: { type: Type.STRING },
                                                    annualFee: { type: Type.STRING }
                                                }
                                            }
                                        },
                                        nirfRanking: { type: Type.STRING },
                                        scholarshipStatus: { type: Type.STRING }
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
            setColleges(data.colleges || []);
            if (!data.colleges || data.colleges.length === 0) {
                setError("No colleges found for the selected criteria. Please try a different location.");
            }
        } catch (err) {
            setError("Failed to fetch college data. Please try again later.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = () => {
        if (selectedState && selectedDistrict) {
            const prompt = `List top colleges in ${selectedDistrict}, ${selectedState}, India. For each college, provide its full address, a list of available courses with annual fees, its latest NIRF ranking (if available), and scholarship status.`;
            fetchColleges(prompt);
        } else {
            setError("Please select both a state and a district.");
        }
    };

    const handleNearbySearch = () => {
        if (navigator.geolocation) {
            setLoading(true);
            setError(null);
            setColleges([]);
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    const prompt = `List top colleges near latitude ${latitude} and longitude ${longitude}. For each college, provide its full address, a list of available courses with annual fees, its latest NIRF ranking (if available), and scholarship status.`;
                    fetchColleges(prompt);
                },
                (geoError) => {
                    setError(`Geolocation error: ${geoError.message}. Please ensure you have granted location permissions.`);
                    setLoading(false);
                }
            );
        } else {
            setError("Geolocation is not supported by your browser.");
        }
    };

    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <button onClick={onBack} className="flex items-center text-slate-600 hover:text-blue-600 font-semibold mb-8 transition-colors">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    Back to Services
                </button>
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-[#0A2540]">Find Your College</h1>
                    <p className="mt-4 text-lg text-slate-600">Search for colleges by location or find ones near you.</p>
                </div>

                <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl border border-slate-200 shadow-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                        <SelectInput label="Select State" value={selectedState} onChange={(e) => setSelectedState(e.target.value)} options={Object.keys(indianStates)} placeholder="-- Choose State --" />
                        <SelectInput label="Select District" value={selectedDistrict} onChange={(e) => setSelectedDistrict(e.target.value)} options={districts} placeholder="-- Choose District --" disabled={!selectedState} />
                    </div>
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <button onClick={handleSearch} disabled={loading || !selectedDistrict} className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-slate-400">
                            {loading ? 'Searching...' : 'Search Colleges'}
                        </button>
                         <button onClick={handleNearbySearch} disabled={loading} className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition-colors disabled:bg-slate-400 flex items-center justify-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                            Find Nearby Colleges
                        </button>
                    </div>
                </div>

                <div className="mt-12">
                    {loading && (
                        <div className="flex flex-col items-center text-center p-8">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                            <p className="mt-4 text-slate-600 font-semibold">Fetching college information...</p>
                        </div>
                    )}
                    {error && <div className="text-center text-red-600 bg-red-100 p-4 rounded-lg font-medium max-w-4xl mx-auto">{error}</div>}
                    
                    {colleges.length > 0 && (
                         <div className="space-y-8 max-w-4xl mx-auto">
                            <h2 className="text-3xl font-bold text-center text-[#0A2540]">Search Results</h2>
                            {colleges.map(college => <CollegeCard key={college.collegeName} college={college} />)}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FindYourCollegePage;
