import React from 'react';

export default function CardGrid() {
  const cards = [
    {
      id: 1,
      title: 'Frontend Development',
      description: 'Build responsive user interfaces using React and Tailwind CSS utilities.',
      tag: 'React',
    },
    {
      id: 2,
      title: 'Backend APIs',
      description: 'Create fast and scalable RESTful APIs using Node.js and Express.',
      tag: 'Node.js',
    },
    {
      id: 3,
      title: 'Database Design',
      description: 'Model and query flexible document schemas efficiently with MongoDB.',
      tag: 'MongoDB',
    },
    {
      id: 4,
      title: 'Full Stack Deployment',
      description: 'Connect frontend and backend services and deploy live web applications.',
      tag: 'MERN',
    },
  ];

  return (
    <section className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">MERN Stack Modules</h2>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div
            key={card.id}
            className="p-6 bg-white rounded-xl shadow-md border border-gray-100 hover:scale-105 hover:shadow-xl transition duration-300 flex flex-col justify-between"
          >
            <div>
              <span className="inline-block px-3 py-1 text-xs font-semibold text-blue-600 bg-blue-100 rounded-full mb-3">
                {card.tag}
              </span>
              <h3 className="text-lg font-bold text-gray-900">{card.title}</h3>
              <p className="text-gray-600 text-sm mt-2">{card.description}</p>
            </div>

            <button className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-800 self-start">
              Learn More →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
