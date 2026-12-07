"use client"

import { useEffect, useRef, useState } from "react"
import { MapPin, Navigation, Car, X } from "lucide-react"
import { FaWalking } from "react-icons/fa"

export default function ClinicLocationMap() {
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const [showDirections, setShowDirections] = useState(false)
  const [travelMode, setTravelMode] = useState<'driving' | 'walking'>('driving')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-zoom-in')
          }
        })
      },
      { threshold: 0.1 }
    )

    if (mapContainerRef.current) {
      observer.observe(mapContainerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const directionsLink = travelMode === 'driving' 
    ? 'https://www.google.com/maps/dir/?api=1&destination=11.6321028,78.118759&travelmode=driving'
    : 'https://www.google.com/maps/dir/?api=1&destination=11.6321028,78.118759&travelmode=walking'

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <div 
        ref={mapContainerRef}
        className="relative overflow-hidden rounded-2xl shadow-2xl border-4 border-white transform scale-95 opacity-0 transition-all duration-700"
      >
        {/* Pulsing border animation */}
        <div className="absolute inset-0 border-[10px] border-green-500/20 rounded-xl pointer-events-none animate-pulse-slow"></div>
        
        {/* Main map iframe with mobile-responsive height */}
       <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d476493.3327787052!2d76.946455!3d11.009822!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8590fe26ec521%3A0xe357a1585b4ebc31!2sAdvanced%20GroHair%20%26%20GloSkin%20R.S.%20Puram%2C%20Coimbatore!5e1!3m2!1sen!2sus!4v1764850266784!5m2!1sen!2sus"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="relative z-10 md:h-[450px]"
          aria-label=""
        ></iframe>
        
        {/* Animated location pin - centered properly */}
        <div className="absolute top-1/2 left-1/2 z-20 transform -translate-x-1/2 -translate-y-full">
          <div className="animate-bounce-slow">
            <div className="bg-blue-500 p-2 rounded-full shadow-lg">
              <MapPin className="w-6 h-6 text-white fill-white" />
            </div>
          </div>
        </div>

        {/* Clinic badge - better positioning */}
        <div className="absolute bottom-4 left-4 z-20 bg-white/90 px-3 py-1.5 rounded-full shadow-md max-w-[90%]">
          <div className="flex items-center space-x-2 truncate">
            <div className="w-2.5 h-2.5 bg-green-500 rounded-full flex-shrink-0"></div>
            <span className="text-blue-500 font-medium text-sm truncate">Adgro Hair Coimbatore</span>
          </div>
        </div>

        {/* Directions button - better positioning */}
        <a href="https://maps.app.goo.gl/xHKTkurNrDfNug5b8">
        <button 
          onClick={() => setShowDirections(true)}
          className="absolute bottom-4 right-4 z-20 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-full shadow-lg flex items-center space-x-2 transition-all text-sm"
        >
          <Navigation className="w-4 h-4" />
          <span>Directions</span>
        </button>
        </a>
      </div>



      <style jsx>{`
        .animate-zoom-in {
          animation: zoomIn 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        @keyframes zoomIn {
          0% {
            transform: scale(0.95);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-pulse-slow {
          animation: pulse 6s infinite;
        }
        @keyframes pulse {
          0%, 100% {
            opacity: 0.2;
          }
          50% {
            opacity: 0.4;
          }
        }
        .animate-bounce-slow {
          animation: bounce 3s infinite;
        }
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.2s ease-out forwards;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  )
}