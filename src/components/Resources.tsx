import React from 'react';

export default function NewsResources() {
  const newsArticles = [
    {
      id: 1,
      type: 'featured',
      badge: 'NEWS',
      badgeColor: 'bg-yellow-400',
      image: './src/assets/laptop-news.png',
      title: 'Class adds $30 million to its balance sheet for a Zoom-friendly edtech solution',
      description: 'Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...',
      hasReadMore: true
    },
    {
      id: 2,
      type: 'small',
      badge: 'PRESS RELEASE',
      badgeColor: 'bg-yellow-400',
      image: './src/assets/children-laptop.png',
      title: 'Class Technologies Inc. Closes $30 Million Series A Financing to Meet High Demand',
      description: 'Class Technologies Inc., the company that created Class,...'
    },
    {
      id: 3,
      type: 'small',
      badge: 'NEWS',
      badgeColor: 'bg-yellow-400',
      image: './src/assets/girl-laptop.png',
      title: "Zoom's earliest investors are betting millions on a better Zoom for schools",
      description: 'Zoom was never created to be a consumer product. Nonetheless, the...'
    },
    {
      id: 4,
      type: 'small',
      badge: 'NEWS',
      badgeColor: 'bg-yellow-400',
      image: './src/assets/cat-laptop.png',
      title: 'Former Blackboard CEO Raises $16M to Bring LMS Features to Zoom Classrooms',
      description: 'This year, investors have reaped big financial returns from betting on Zoom...'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-blue-900 mb-4">
            Latest News and Resources
          </h2>
          <p className="text-gray-500">
            See the developments that have occurred to Skillines in the world
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Featured Article - Grande carte à gauche */}
          {newsArticles
            .filter(article => article.type === 'featured')
            .map(article => (
              <div key={article.id} className="md:row-span-2">
                <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div className="relative">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-80 object-cover"
                    />
                    <span className={`absolute bottom-4 left-4 ${article.badgeColor} text-xs font-bold px-4 py-2 rounded-full`}>
                      {article.badge}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {article.description}
                    </p>
                    {article.hasReadMore && (
                      <a href="#" className="text-gray-500 hover:text-gray-700 underline">
                        Read more
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}

          {/* Small Articles - Petites cartes à droite */}
          <div className="flex flex-col gap-8">
            {newsArticles
              .filter(article => article.type === 'small')
              .map(article => (
                <div key={article.id} className="flex gap-4 bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow p-4">
                  <div className="relative w-40 h-32 flex-shrink-0">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover rounded-2xl"
                    />
                    <span className={`absolute bottom-2 left-2 ${article.badgeColor} text-xs font-bold px-3 py-1 rounded-full`}>
                      {article.badge}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {article.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {article.description}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}