import React from 'react';

// --- Icon Components ---
const TechnologyIcon = () => (
    <div className="w-16 h-16 bg-blue-100/70 rounded-lg flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
    </div>
);

const PsychologyIcon = () => (
    <div className="w-16 h-16 bg-purple-100/70 rounded-lg flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
    </div>
);

const TrendingIcon = () => (
    <div className="w-16 h-16 bg-orange-100/70 rounded-lg flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
    </div>
);


const blogsData = {
    technology: {
        title: "Technology",
        icon: <TechnologyIcon />,
        posts: [
            { id: 'tech1', title: 'The Rise of AI in Career Planning', views: 2150 },
            { id: 'tech2', title: 'Why Learning to Code is a Superpower', views: 1800 },
            { id: 'tech3', title: 'Top 5 Tech Skills for the Next Decade', views: 3020 },
            { id: 'tech4', title: 'Cybersecurity Basics for Students', views: 1550 }
        ]
    },
    studentPsychology: {
        title: "Student Psychology",
        icon: <PsychologyIcon />,
        posts: [
            { id: 'psy1', title: 'How to Beat Exam Stress: 5 Proven Techniques', views: 4500 },
            { id: 'psy2', title: 'The Power of a Growth Mindset in Learning', views: 3200 },
            { id: 'psy3', title: 'Effective Focus Techniques for Long Study Sessions', views: 2800 },
            { id: 'psy4', title: 'Building Resilience in Your Academic Journey', views: 2550 }
        ]
    },
    trending: {
        title: "Trending",
        icon: <TrendingIcon />,
        posts: [
            { id: 'news1', title: 'Internship Opportunities: Remote Roles on the Rise', views: 1980 },
            { id: 'news2', title: 'The Latest Trends in EdTech for 2024', views: 2300 },
            { id: 'news3', title: 'NEP 2020: What Students Need to Know Now', views: 3100 },
            { id: 'news4', title: 'Scholarship Deadlines to Watch This Semester', views: 4000 }
        ]
    }
};

const BlogCard = ({ post, icon }: { post: { title: string; views: number }; icon: React.ReactNode }) => (
    <div className="group bg-white rounded-xl shadow-md p-6 border border-slate-200 flex flex-col h-full text-left hover:-translate-y-1.5 transition-transform duration-300">
        <div className="mb-4">
            {icon}
        </div>
        <div className="flex-grow">
            <h4 className="text-lg font-bold text-slate-800 leading-snug">{post.title}</h4>
        </div>
        <p className="text-sm text-slate-500 mt-4">{post.views.toLocaleString()} views</p>
    </div>
);


const BlogsPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                 <button onClick={onBack} className="flex items-center text-slate-600 hover:text-blue-600 font-semibold mb-12 transition-colors">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    Back to Services
                </button>

                <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-[#0A2540]">Blogs</h1>
                    <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
                        Insights and advice on technology, student life, and career trends to help you stay ahead.
                    </p>
                </div>

                <div className="mt-16 space-y-16">
                    {Object.values(blogsData).map((category) => (
                        <div key={category.title}>
                            <div className="flex justify-between items-center mb-8 border-b-2 border-blue-200 pb-2">
                                <h2 className="text-3xl font-bold text-[#0A2540]">{category.title}</h2>
                                <button className="bg-white text-slate-700 px-4 py-2 rounded-lg font-semibold hover:bg-slate-100 transition-all shadow-sm border border-slate-300">
                                    View more
                                </button>
                            </div>
                            <div className="grid grid-flow-col auto-cols-[16rem] gap-6 overflow-x-auto pb-4 -mx-4 px-4">
                                {category.posts.map(post => (
                                    <BlogCard key={post.id} post={post} icon={category.icon} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BlogsPage;