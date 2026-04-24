import React from 'react';

const reviews = [
    {
        quote: "Future Compass completely changed my perspective on career choices. The guidance I received was invaluable for getting into my dream university.",
        name: 'Priya Sharma',
        role: 'Class 12 Student',
        avatar: 'https://i.pravatar.cc/150?img=1',
    },
    {
        quote: "As a parent, I was worried about my son's future. The counselors at Future Compass were incredibly supportive and knowledgeable. Highly recommended!",
        name: 'Ankit Mehta',
        role: 'Parent',
        avatar: 'https://i.pravatar.cc/150?img=3',
    },
    {
        quote: "The entrance exam preparation material was top-notch. I felt confident and well-prepared, and my results showed it. Thank you!",
        name: 'Rohan Desai',
        role: 'Engineering Aspirant',
        avatar: 'https://i.pravatar.cc/150?img=5',
    },
];

const ReviewsSection: React.FC = () => {
    return (
        <section id="reviews" className="py-20 sm:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A2540] tracking-tight">
                        What Our Students Say
                    </h2>
                    <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
                        Real stories from students and parents who found their path with us.
                    </p>
                </div>
                <div className="mt-16 grid gap-8 md:grid-cols-3">
                    {reviews.map((review, index) => (
                        <div key={index} className="bg-white p-8 rounded-xl shadow-lg flex flex-col">
                            <blockquote className="text-slate-700 flex-grow">
                                <p>"{review.quote}"</p>
                            </blockquote>
                            <footer className="mt-6 flex items-center">
                                <img className="h-12 w-12 rounded-full object-cover" src={review.avatar} alt={review.name} />
                                <div className="ml-4">
                                    <p className="font-semibold text-[#0A2540]">{review.name}</p>
                                    <p className="text-slate-500">{review.role}</p>
                                </div>
                            </footer>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ReviewsSection;