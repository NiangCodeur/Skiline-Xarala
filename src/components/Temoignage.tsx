import React, { useState } from "react";
import TitleSection from "../components/Title";
import Button from "./Button";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface Testimonial {
  id: number;
  name: string;
  image: string;
  text: string;
  rating: number;
  reviewCount: number;
  platform: string;
}

export default function Temoignage() {
  const [imageIndex, setImageIndex] = useState(0);

  const images: string[] = [
    "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  ];

  // const testimonials: Testimonial[] = [
  //   {
  //     id: 1,
  //     name: "Gloria Rose",
  //     image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  //     text: "Thank you so much for your help. It's exactly what I've been looking for. You won't regret it. It really saves me time and effort. Skilline is exactly what our business has been lacking.",
  //     rating: 5,
  //     reviewCount: 12,
  //     platform: "Yelp"
  //   },
  // ];

  const nextImage = () => {
    setImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="my-20">
      <div className="container mx-auto">
        <div className="flex items-center justify-between gap-12">
          {/* Left Content Section */}
          <div className="w-1/2">
            <TitleSection
              sousTitre=""
              titre="What They Say?"
              description="Skilline has got more than 100k positive ratings from our users around the world. Some of the students and teachers were greatly helped by the Skilline. Are you too? Please give your assessment"
            />
            <Button text="Write your assessment" className="mt-20" />
          </div>

          {/* Right Image Carousel Section */}
          <div className="w-1/2 relative flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Main Image */}
              <img
                src={images[imageIndex]}
                alt={`Person ${imageIndex + 1}`}
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />

              {/* Navigation Buttons */}
              <button
                onClick={prevImage}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 bg-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110 z-10"
                aria-label="Previous image"
              >
                <FaChevronLeft className="w-5 h-5 text-gray-700" />
              </button>

              <button
                onClick={nextImage}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 bg-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110 z-10"
                aria-label="Next image"
              >
                <FaChevronRight className="w-5 h-5 text-gray-700" />
              </button>

              {/* Pagination Indicators */}
              <div className="flex justify-center gap-2 mt-6">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setImageIndex(index)}
                    className={`rounded-full transition-all ${
                      index === imageIndex
                        ? "w-8 h-2 bg-blue-600"
                        : "w-2 h-2 bg-gray-300 hover:bg-gray-400"
                    }`}
                    aria-label={`Go to image ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}