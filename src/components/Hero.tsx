import { FaPlay, FaCalendar, FaEnvelope, FaChartBar } from 'react-icons/fa';
import HeroImage from "../assets/girl.png"
import Button from './Button'

const cards = [
    {
      id: 1,
      position: "top-50 left-0",
      title: "250k",
      subtitle: "Assisted Student",
      icon: "calendar",
      color: "blue"
    },
    {
      id: 2,
      position: "top-80 right-0",
      title: "Congratulations",
      subtitle: "Your admission completed",
      icon: "mail",
      color: "orange"
    },
    {
      id: 3,
      position: "bottom-16 left-0",
      title: "User Experience Class",
      subtitle: "Today at 12:00 PM",
      hasButton: true
    },
    {
      id: 4,
      position: "top-50 right-12",
      icon: "chart"
    }
  ];

export default function Hero() {
  return (
    <section>
      <div className='flex items-center justify-between bg-[#FDF2E1] md:flex-row flex-col'>
      <div className='w-1/2 h-screen p-16'>
        <h1 className='text-5xl sm:text-5xl font-bold mt-30'>
          <span className='text-purple-700'>Studying</span> Online is now much easier
        </h1>
        <p className="text-2xl my-5">Skilline is an interesting platform that will
           teach you in more an interactive way</p>

           <div className='flex items-center gap-10'>
            <Button text={'Join for free'} />
            <div className="flex items-center gap-5">
              <FaPlay className="text-sky-300 text-3xl" />
            <p>Watch how it works</p>
            </div>
            
           </div>
      </div>
{/* -------------Image Hero-------------- */}
      <div className='w-1/2 h-screen flex items-center justify-center'>
        {/* Conteneur relatif pour les cartes */}
        <div className='relative'>
          <img src={HeroImage} alt="" width="500" />
          
          {/* Cartes positionnées par rapport à l'image */}
          {cards.map((card) => (
            <div key={card.id} className={`absolute ${card.position} bg-white rounded-2xl shadow-xl p-4 animate-bounce `}>
              {card.icon === "calendar" && (
                <>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-400 rounded-lg flex items-center justify-center">
                      <FaCalendar className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-bold">{card.title}</div>
                      <div className="text-sm text-gray-500">{card.subtitle}</div>
                    </div>
                  </div>
                </>
              )}
              
              {card.icon === "mail" && (
                <>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-orange-400 rounded-lg flex items-center justify-center">
                      <FaEnvelope className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-bold">{card.title}</div>
                      <div className="text-sm text-gray-500">{card.subtitle}</div>
                    </div>
                  </div>
                </>
              )}
              
              {card.hasButton && (
                <>
                  <div className="flex items-start gap-3 mb-3">
                    <img 
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop" 
                      alt="Instructor" 
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold">{card.title}</div>
                      <div className="text-sm text-gray-500">{card.subtitle}</div>
                    </div>
                  </div>
                  <button className="w-full bg-pink-500 text-white py-2 rounded-full">
                    Join Now
                  </button>
                </>
              )}
              
              {card.icon === "chart" && (
                <div className="bg-pink-100 p-3 rounded-2xl">
                  <FaChartBar className="w-6 h-6 text-pink-500" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      </div>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#FDF2E1" fill-opacity="1" d="M0,64L40,74.7C80,85,160,107,240,117.3C320,128,400,128,480,106.7C560,85,640,43,720,69.3C800,96,880,192,960,208C1040,224,1120,160,1200,133.3C1280,107,1360,117,1400,122.7L1440,128L1440,0L1400,0C1360,0,1280,0,1200,0C1120,0,1040,0,960,0C880,0,800,0,720,0C640,0,560,0,480,0C400,0,320,0,240,0C160,0,80,0,40,0L0,0Z"></path></svg>
    </section>
  )
}
