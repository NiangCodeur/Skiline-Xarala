
import React from 'react';

export default function TrustedCompanies() {
  const companies = [
    { name: 'Google', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
    { name: 'Netflix', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg' },
    { name: 'Airbnb', logo: 'https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg' },
    { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
    { name: 'Facebook', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Facebook_Logo_%282019%29.svg' },
    { name: 'Grab', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Grab_Logo.svg' }
  ];

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-6">
        {/* Titre */}
        <h2 className="text-center text-gray-400 text-sm mb-8">
          Trusted by 5,000+ Companies Worldwide
        </h2>

        {/* Logos */}
        <div className="grid grid-cols-2 md:flex items-center justify-center gap-12 flex-wrap lg:flex-row flex-col">
          {companies.map((company, index) => (
            <div key={index} className="opacity-30 hover:opacity-60 transition-opacity">
              <img 
                src={company.logo} 
                alt={company.name} 
                className="h-8 grayscale"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}