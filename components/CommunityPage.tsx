import React from 'react';

const mockPosts = [
    {
        id: 1,
        author: 'Ananya Sharma',
        role: 'Engineering Student, IIT Bombay',
        avatar: 'https://avatar.iran.liara.run/public/girl?username=Ananya',
        time: '2 hours ago',
        title: 'Tips for JEE Advanced Preparation?',
        content: "Hey everyone! I'm in my final year now and wanted to share some strategies that helped me crack JEE Advanced. My top tip: focus on understanding concepts deeply rather than just memorizing formulas. Also, solving past papers is crucial. Anyone else have tips to share for the juniors?",
    },
    {
        id: 2,
        author: 'Rohan Verma',
        role: 'Class 12, Commerce',
        avatar: 'https://avatar.iran.liara.run/public/boy?username=Rohan',
        time: '5 hours ago',
        title: 'Confused between B.Com (Hons) and BBA',
        content: "I'm currently in Class 12 with Commerce and I'm trying to decide my path for undergrad. I'm interested in business but not sure which degree is better for the long run. Can any seniors in these fields share their experience? What are the job prospects like for each?",
    },
    {
        id: 3,
        author: 'Priya Desai',
        role: 'Medical Student, AIIMS Delhi',
        avatar: 'https://avatar.iran.liara.run/public/girl?username=Priya',
        time: '1 day ago',
        title: 'Managing NEET stress is key!',
        content: "The pressure during NEET prep can be immense. Remember to take breaks, get enough sleep, and talk to someone if you're feeling overwhelmed. Your mental health is just as important as your rank. Stay healthy and study smart!",
    },
];

const CommunityPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    return (
        <div className="bg-slate-100 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <button onClick={onBack} className="flex items-center text-slate-600 hover:text-blue-600 font-semibold mb-8 transition-colors">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    Back to Home
                </button>

                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-[#0A2540]">Future Compass Community</h1>
                    <p className="mt-4 text-lg text-slate-600">Connect with peers, ask questions, and learn from seniors.</p>
                </div>

                <div className="max-w-3xl mx-auto">
                    {/* Create Post Section */}
                    <div className="bg-white p-6 rounded-xl shadow-md mb-8">
                        <textarea 
                            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            rows={3}
                            placeholder="Share your thoughts or ask a question..."
                        ></textarea>
                        <div className="flex justify-end mt-4">
                            <button className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors">
                                Post
                            </button>
                        </div>
                    </div>

                    {/* Feed */}
                    <div className="space-y-6">
                        {mockPosts.map(post => (
                            <div key={post.id} className="bg-white p-6 rounded-xl shadow-md">
                                <div className="flex items-start">
                                    <img src={post.avatar} alt={post.author} className="w-12 h-12 rounded-full" />
                                    <div className="ml-4">
                                        <div className="flex items-baseline">
                                            <p className="font-bold text-slate-800">{post.author}</p>
                                            <p className="text-xs text-slate-500 ml-2">&bull; {post.time}</p>
                                        </div>
                                        <p className="text-sm text-slate-500">{post.role}</p>
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <h2 className="text-xl font-bold text-blue-800">{post.title}</h2>
                                    <p className="text-slate-700 mt-2 leading-relaxed">{post.content}</p>
                                </div>
                                <div className="mt-4 border-t border-slate-200 pt-3 flex space-x-6 text-slate-500">
                                     <button className="flex items-center space-x-2 hover:text-blue-600">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 18.236V6.764l3.13-2.504A2 2 0 0112.5 6.135V8m-3-4.135L9 2m3 4.135l-3-4.135"></path></svg>
                                        <span>Like</span>
                                    </button>
                                     <button className="flex items-center space-x-2 hover:text-blue-600">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
                                        <span>Comment</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CommunityPage;
