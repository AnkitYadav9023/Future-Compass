import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";

// --- Type Definitions ---
type InterestCategory = 'Analytical' | 'Creative' | 'Social' | 'Practical';

interface QuizQuestion {
    question: string;
    options: {
        text: string;
        category: InterestCategory;
    }[];
}

interface CourseRecommendation {
    courseName: string;
    description: string;
    careerPaths: string[];
    keySubjects: string[];
}

interface ApiResponse {
    courses: CourseRecommendation[];
}

// --- Quiz Data ---
const quizQuestions: QuizQuestion[] = [
    {
        question: "Which of these activities sounds most appealing to you?",
        options: [
            { text: "Solving a complex math problem or puzzle.", category: "Analytical" },
            { text: "Creating a piece of art or writing a story.", category: "Creative" },
            { text: "Organizing a fun event for friends or community.", category: "Social" },
            { text: "Building a model or fixing a broken gadget.", category: "Practical" },
        ],
    },
    {
        question: "When working on a group project, what role do you naturally take?",
        options: [
            { text: "The strategist, analyzing the data and planning the approach.", category: "Analytical" },
            { text: "The innovator, brainstorming new and unique ideas.", category: "Creative" },
            { text: "The coordinator, ensuring everyone works well together.", category: "Social" },
            { text: "The doer, focusing on getting the tasks done efficiently.", category: "Practical" },
        ],
    },
    {
        question: "Which subject type do you enjoy most in school?",
        options: [
            { text: "Sciences and Mathematics", category: "Analytical" },
            { text: "Arts, Music, and Literature", category: "Creative" },
            { text: "History and Social Studies", category: "Social" },
            { text: "Workshops and Physical Education", category: "Practical" },
        ],
    },
    {
        question: "How do you prefer to learn new things?",
        options: [
            { text: "By reading books and understanding theories.", category: "Analytical" },
            { text: "By experimenting and creating something new.", category: "Creative" },
            { text: "By discussing and debating ideas with others.", category: "Social" },
            { text: "Through hands-on practice and real-world application.", category: "Practical" },
        ],
    },
    {
        question: "What kind of work environment excites you?",
        options: [
            { text: "A structured environment focused on research and logic.", category: "Analytical" },
            { text: "A flexible, dynamic space where I can express myself.", category: "Creative" },
            { text: "A collaborative setting where I can help and interact with people.", category: "Social" },
            { text: "An active environment, possibly outdoors or in a workshop.", category: "Practical" },
        ],
    },
    {
        question: "If you had a free afternoon, you would most likely...",
        options: [
            { text: "Play a strategy game like chess or Sudoku.", category: "Analytical" },
            { text: "Draw, paint, or play a musical instrument.", category: "Creative" },
            { text: "Volunteer or hang out with a large group of friends.", category: "Social" },
            { text: "Go for a hike, work on a DIY project, or play a sport.", category: "Practical" },
        ],
    },
    {
        question: "Which of these job descriptions sounds most interesting?",
        options: [
            { text: "Data Scientist: analyzing trends to solve problems.", category: "Analytical" },
            { text: "Graphic Designer: creating visual concepts for brands.", category: "Creative" },
            { text: "Social Worker: helping individuals and families improve their lives.", category: "Social" },
            { text: "Mechanical Engineer: designing and building machines.", category: "Practical" },
        ],
    },
    {
        question: "What's more important to you in a future career?",
        options: [
            { text: "Intellectual challenge and finding the 'right' answer.", category: "Analytical" },
            { text: "Self-expression and bringing new ideas to life.", category: "Creative" },
            { text: "Making a positive impact on society and helping others.", category: "Social" },
            { text: "Producing tangible results you can see and touch.", category: "Practical" },
        ],
    },
    {
        question: "When you watch a movie, what do you pay most attention to?",
        options: [
            { text: "The plot intricacies and logical consistency.", category: "Analytical" },
            { text: "The cinematography, music, and artistic direction.", category: "Creative" },
            { text: "The characters' relationships and emotional journeys.", category: "Social" },
            { text: "The action sequences and special effects.", category: "Practical" },
        ],
    },
    {
        question: "Choose a motto that best fits you:",
        options: [
            { text: "'Think before you act.'", category: "Analytical" },
            { text: "'Think outside the box.'", category: "Creative" },
            { text: "'Together, we can achieve more.'", category: "Social" },
            { text: "'Actions speak louder than words.'", category: "Practical" },
        ],
    },
];


const CourseRecPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [quizStarted, setQuizStarted] = useState(false);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [scores, setScores] = useState<Record<InterestCategory, number>>({ Analytical: 0, Creative: 0, Social: 0, Practical: 0 });
    const [quizCompleted, setQuizCompleted] = useState(false);
    const [recommendations, setRecommendations] = useState<ApiResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    
    const handleStartQuiz = () => {
        setQuizStarted(true);
    };

    const handleAnswer = async (category: InterestCategory) => {
        const newScores = { ...scores, [category]: scores[category] + 1 };
        setScores(newScores);

        if (currentQuestionIndex < quizQuestions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            setQuizCompleted(true);
            await fetchRecommendations(newScores);
        }
    };
    
    const getDominantInterest = (finalScores: Record<InterestCategory, number>): InterestCategory => {
        return Object.keys(finalScores).reduce((a, b) => finalScores[a as InterestCategory] > finalScores[b as InterestCategory] ? a : b) as InterestCategory;
    };

    const fetchRecommendations = async (finalScores: Record<InterestCategory, number>) => {
        setLoading(true);
        setError(null);
        
        const dominantInterest = getDominantInterest(finalScores);
        
        try {
            const prompt = `Based on a student's dominant interest profile being '${dominantInterest}', recommend 5 suitable academic courses or fields of study for a high school student in India. For each course, provide a brief description, a few potential career paths, and the key subjects involved.`;

            const resp = await fetch('/api/genai/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: 'gemini-2.5-flash',
                    prompt,
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            courses: {
                                type: Type.ARRAY,
                                items: {
                                    type: Type.OBJECT,
                                    properties: {
                                        courseName: { type: Type.STRING },
                                        description: { type: Type.STRING },
                                        careerPaths: { type: Type.ARRAY, items: { type: Type.STRING } },
                                        keySubjects: { type: Type.ARRAY, items: { type: Type.STRING } }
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
            setRecommendations(data);
        } catch (err) {
            setError("We encountered an issue generating your recommendations. Please try again.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };
    
    const handleRetakeQuiz = () => {
        setQuizStarted(false);
        setCurrentQuestionIndex(0);
        setScores({ Analytical: 0, Creative: 0, Social: 0, Practical: 0 });
        setQuizCompleted(false);
        setRecommendations(null);
        setError(null);
    };

    const renderQuiz = () => {
        const question = quizQuestions[currentQuestionIndex];
        const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;

        return (
            <div className="w-full max-w-4xl mx-auto text-center">
                 <div className="mb-8">
                    <p className="text-slate-600 mb-2">Question ${currentQuestionIndex + 1} of ${quizQuestions.length}</p>
                    <div className="w-full bg-slate-200 rounded-full h-2.5">
                        <div className="bg-blue-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
                    </div>
                </div>
                <h2 className="text-3xl font-bold text-[#0A2540] mb-10">{question.question}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {question.options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleAnswer(option.category)}
                            className="text-left bg-white p-6 rounded-lg border-2 border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                        >
                           <p className="text-lg font-semibold text-slate-800">{option.text}</p>
                        </button>
                    ))}
                </div>
            </div>
        );
    };
    
    const renderResults = () => {
        if (loading) {
            return (
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <h2 className="mt-6 text-2xl font-semibold text-slate-700">Analyzing your interests...</h2>
                    <p className="text-slate-500 mt-2">Generating personalized recommendations just for you!</p>
                </div>
            );
        }
        if (error) {
            return (
                 <div className="text-center">
                    <p className="text-red-600 bg-red-100 p-4 rounded-lg font-medium">{error}</p>
                    <button onClick={handleRetakeQuiz} className="mt-6 bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors">
                        Try Again
                    </button>
                </div>
            );
        }
        if (recommendations) {
            const dominantInterest = getDominantInterest(scores);
            return (
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-extrabold text-[#0A2540]">Your Personalized Recommendations</h2>
                        <p className="mt-4 text-lg text-slate-600">Based on your answers, you show a strong interest in <span className="font-bold text-blue-600">{dominantInterest}</span> fields.</p>
                        <p className="text-slate-500">Here are some courses that might be a great fit for you:</p>
                    </div>
                    <div className="space-y-8">
                        {recommendations.courses.map(course => (
                            <div key={course.courseName} className="bg-white rounded-xl border border-slate-200 shadow-md p-6">
                                <h3 className="text-2xl font-bold text-blue-800">{course.courseName}</h3>
                                <p className="text-slate-600 mt-2">{course.description}</p>
                                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <h4 className="font-semibold text-slate-800 mb-1">Potential Career Paths</h4>
                                        <ul className="list-disc list-inside text-slate-500">
                                            {course.careerPaths.map(path => <li key={path}>{path}</li>)}
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-slate-800 mb-1">Key Subjects</h4>
                                         <ul className="list-disc list-inside text-slate-500">
                                            {course.keySubjects.map(sub => <li key={sub}>{sub}</li>)}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                     <div className="text-center mt-12">
                        <button onClick={handleRetakeQuiz} className="bg-white text-slate-700 font-bold py-3 px-8 rounded-lg hover:bg-slate-100 transition-colors border border-slate-300 shadow-sm">
                            Retake Quiz
                        </button>
                    </div>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                 <button onClick={onBack} className="flex items-center text-slate-600 hover:text-blue-600 font-semibold mb-8 transition-colors">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    Back to Services
                </button>
                
                {!quizStarted ? (
                    <div className="text-center max-w-3xl mx-auto">
                        <h1 className="text-4xl font-extrabold text-[#0A2540]">Discover Your Perfect Course</h1>
                        <p className="mt-4 text-lg text-slate-600">
                            Answer 10 quick questions to analyze your interests and get personalized course recommendations. Find the path that truly inspires you!
                        </p>
                        <button onClick={handleStartQuiz} className="mt-10 bg-blue-600 text-white font-bold py-4 px-10 text-lg rounded-lg hover:bg-blue-700 transition-transform hover:scale-105">
                            Start the Quiz
                        </button>
                    </div>
                ) : (
                    quizCompleted ? renderResults() : renderQuiz()
                )}

            </div>
        </div>
    );
};

export default CourseRecPage;