import React, { forwardRef } from 'react';

// Icons based on the image provided
const EntranceExamIcon = () => (
    <div className="w-16 h-16 bg-orange-100/70 rounded-lg flex items-center justify-center">
        <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2">
            <circle cx="12" cy="12" r="10"></circle>
            <circle cx="12" cy="12" r="6"></circle>
            <circle cx="12" cy="12" r="2"></circle>
        </svg>
    </div>
);

const FindCollegeIcon = () => (
    <div className="w-16 h-16 bg-purple-100/70 rounded-lg flex items-center justify-center">
        <svg className="w-9 h-9 text-purple-500" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0l-2.072-2.072a50.57 50.57 0 01-2.254-2.254l2.072 2.072z"></path>
        </svg>
    </div>
);

const CollaborationIcon = () => (
    <div className="w-16 h-16 bg-green-100/70 rounded-lg flex items-center justify-center">
        <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
        </svg>
    </div>
);

const CourseRecIcon = () => (
    <div className="w-16 h-16 bg-blue-100/70 rounded-lg flex items-center justify-center">
        <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
        </svg>
    </div>
);

const ExpertsIcon = () => (
    <div className="w-16 h-16 bg-fuchsia-100/70 rounded-lg flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-fuchsia-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
    </div>
);

const IndustryExposureIcon = () => (
    <div className="w-16 h-16 bg-teal-100/70 rounded-lg flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
             <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
    </div>
);

const NationalEducationIcon = () => (
    <div className="w-16 h-16 bg-sky-100/70 rounded-lg flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18M18.75 3v18M9 6.75h6.75M9 11.25h6.75M9 15.75h6.75" />
        </svg>
    </div>
);

const BlogsIcon = () => (
    <div className="w-16 h-16 bg-yellow-100/70 rounded-lg flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3h9M7 16h6M7 12h6M7 8h6" />
        </svg>
    </div>
);

interface Service {
    id: string;
    icon: JSX.Element;
    title: string;
    description: string;
}

const services: Service[] = [
    {
        id: 'nationalEducationInitiative',
        icon: <NationalEducationIcon />,
        title: 'National Education Initiative',
        description: 'Explore government schemes, scholarships, and loans designed to support your educational journey.',
    },
    {
        id: 'industryExposure',
        icon: <IndustryExposureIcon />,
        title: 'Industry Exposure Program',
        description: 'Gain practical, skill-based learning through real-world workshops, NGO tasks, and competitive events to explore different sectors.',
    },
    {
        id: 'parentsCounseling',
        icon: <CollaborationIcon />,
        title: 'Parents Counseling',
        description: 'Bridge the gap between student aspirations and parental expectations through collaborative counseling sessions and family guidance.',
    },
    {
        id: 'connectExperts',
        icon: <ExpertsIcon />,
        title: 'Connect with Experts',
        description: 'Access to certified educational psychologists and career experts for mental health support and professional guidance during crucial academic phases.',
    },
    {
        id: 'examPrep',
        icon: <EntranceExamIcon />,
        title: 'Entrance Exam Preparation',
        description: 'Comprehensive preparation for JEE, NEET, CLAT, and other competitive exams with expert mentorship and personalized study plans.',
    },
     {
        id: 'courseRec',
        icon: <CourseRecIcon />,
        title: 'Course Recommendation',
        description: 'AI-powered course suggestions based on your aptitude, interests, and market trends. Make informed decisions about your academic future.',
    },
    {
        id: 'findCollege',
        icon: <FindCollegeIcon />,
        title: 'Find Your College',
        description: 'Discover the perfect college match based on your interests, scores, and career goals. Get insights into admissions, fees, and placement records.',
    },
    {
        id: 'blogs',
        icon: <BlogsIcon />,
        title: 'Blogs',
        description: 'Read articles on technology, student psychology, and trending news to stay informed and inspired.',
    }
];

interface ServicesSectionProps {
    onNavigate: (page: string) => void;
}

const ServicesSection = forwardRef<HTMLElement, ServicesSectionProps>(({ onNavigate }, ref) => {
    const cardBaseClasses = "text-left bg-white p-8 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ease-in-out";
    const clickablePages = ['examPrep', 'findCollege', 'parentsCounseling', 'courseRec', 'connectExperts', 'industryExposure', 'nationalEducationInitiative', 'blogs'];

    return (
        <section ref={ref} id="services" className="py-20 sm:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A2540] tracking-tight">
                        Our Services
                    </h2>
                    <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
                        Comprehensive educational guidance tailored to your unique needs and aspirations.
                    </p>
                </div>
                <div className="mt-20">
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service) => (
                            <button 
                                key={service.id} 
                                onClick={() => clickablePages.includes(service.id) && onNavigate(service.id)}
                                className={`${cardBaseClasses} ${clickablePages.includes(service.id) ? 'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2' : 'cursor-default'}`}>
                                {service.icon}
                                <h3 className="mt-6 text-xl font-semibold text-[#0A2540]">{service.title}</h3>
                                <p className="mt-2 text-slate-500 ">{service.description}</p>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
});

export default ServicesSection;
