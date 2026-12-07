"use client";

import { useEffect, useState, useRef } from 'react';

// Wistia Video Component
function WistiaVideo({ videoId, paddingPercentage = "177.78%", isActive, onPlay }) {
  const videoRef = useRef(null);
  const videoInitialized = useRef(false);

  useEffect(() => {
    // Load Wistia scripts if not already loaded
    const loadScripts = () => {
      // Main Wistia script
      if (!document.querySelector('script[src*="wistia.com/assets/external/E-v1.js"]')) {
        const mainScript = document.createElement('script');
        mainScript.src = 'https://fast.wistia.com/assets/external/E-v1.js';
        mainScript.async = true;
        document.body.appendChild(mainScript);
      }

      // Video-specific JSONP
      if (!document.querySelector(`script[src*="${videoId}.jsonp"]`)) {
        const jsonpScript = document.createElement('script');
        jsonpScript.src = `https://fast.wistia.com/embed/medias/${videoId}.jsonp`;
        jsonpScript.async = true;
        document.body.appendChild(jsonpScript);
      }
    };

    loadScripts();

    // Initialize Wistia video when component mounts
    const initializeVideo = () => {
      if (window.Wistia && document.querySelector(`.wistia_async_${videoId}`)) {
        const video = window.Wistia.api(`wistia_async_${videoId}`);
        
        // Set initial state - paused with autoPlay: false
        if (video && !videoInitialized.current) {
          videoInitialized.current = true;
          
          // IMPORTANT: Set autoPlay to false explicitly
          video.setOption('autoPlay', false);
          video.setOption('playbar', true);
          video.setOption('controlsVisibleOnLoad', true);
          
          // Force pause immediately
          video.pause();
          
          // Add play event listener
          video.bind("play", () => {
            onPlay(videoId);
          });

          // Also bind to "cancelload" to prevent auto-play
          video.bind("beforeremove", () => {
            video.pause();
          });
        }
      }
    };

    // Check if Wistia is loaded, otherwise wait for it
    if (window.Wistia) {
      setTimeout(initializeVideo, 100); // Small delay to ensure DOM is ready
    } else {
      const wistiaLoadedHandler = () => {
        setTimeout(initializeVideo, 100);
      };
      window.addEventListener('load', wistiaLoadedHandler);
      
      // Also check periodically
      const checkInterval = setInterval(() => {
        if (window.Wistia) {
          clearInterval(checkInterval);
          wistiaLoadedHandler();
        }
      }, 500);

      return () => {
        window.removeEventListener('load', wistiaLoadedHandler);
        clearInterval(checkInterval);
      };
    }
  }, [videoId, onPlay]);

  // Pause video when it becomes inactive
  useEffect(() => {
    if (!isActive && window.Wistia) {
      const video = window.Wistia.api(`wistia_async_${videoId}`);
      if (video) {
        video.pause();
      }
    }
  }, [isActive, videoId]);

  return (
    <div className="w-full h-full rounded-xl overflow-hidden shadow-lg">
      <div 
        className="wistia_responsive_padding" 
        style={{ 
          padding: `${paddingPercentage} 0 0 0`, 
          position: 'relative',
        }}
        ref={videoRef}
      >
        <div 
          className="wistia_responsive_wrapper" 
          style={{ 
            height: '100%', 
            left: 0, 
            position: 'absolute', 
            top: 0, 
            width: '100%' 
          }}
        >
          <iframe
            src={`https://fast.wistia.net/embed/iframe/${videoId}?videoFoam=true&autoPlay=false&playbar=true&controlsVisibleOnLoad=true`}
            title={`Client Transformation Video ${videoId}`}
            allow="autoplay; fullscreen"
            allowTransparency={true}
            frameBorder="0"
            scrolling="no"
            className="wistia_embed"
            name={`wistia_embed_${videoId}`}
            width="100%"
            height="100%"
            style={{ borderRadius: '0.75rem' }}
          ></iframe>
        </div>
      </div>
    </div>
  );
}

// YouTube Video Component
function YouTubeVideo({ videoId }) {
  // Calculate aspect ratio padding (16:9 = 56.25%, but we'll match the Wistia videos)
  const getYouTubePadding = () => {
    return "177.78%"; // Match Wistia videos padding
  };

  return (
    <div className="w-full h-full rounded-xl overflow-hidden shadow-lg">
      <div 
        className="relative"
        style={{ 
          paddingBottom: getYouTubePadding(),
          position: 'relative',
        }}
      >
        <iframe
          src={`https://www.youtube.com/embed/faOHwHoWD08?feature=share`}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute top-0 left-0 w-full h-full rounded-xl"
          frameBorder="0"
          style={{ borderRadius: '0.75rem' }}
        ></iframe>
      </div>
    </div>
  );
}

// Main Carousel Component
export default function VideosCarousel() {
  const videos = [
    { id: '5vqmqnw7vg', title: 'Client Transformation 1', padding: '177.78%', type: 'wistia' },
    { id: 'fxkfomgjyo', title: 'Client Transformation 2', padding: '177.78%', type: 'wistia' },
    { id: 'kd9o2zumr1', title: 'Client Transformation 3', padding: '178.06%', type: 'wistia' },
    { id: 'dQw4w9WgXcQ', title: 'YouTube Video', padding: '177.78%', type: 'youtube' }, // Example YouTube ID
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [playingVideoId, setPlayingVideoId] = useState(null);

  const handlePlay = (videoId) => {
    setPlayingVideoId(videoId);
    
    // Pause all other videos
    videos.forEach(video => {
      if (video.id !== videoId && video.type === 'wistia') {
        // Use iframe API to pause Wistia videos
        const iframe = document.querySelector(`iframe[name="wistia_embed_${video.id}"]`);
        if (iframe && iframe.contentWindow) {
          // Send pause command to Wistia iframe
          iframe.contentWindow.postMessage({
            method: 'pause',
            value: true
          }, '*');
        }
      }
      // Note: YouTube videos will need their own pause logic
    });
  };

  const nextSlide = () => {
    // Pause currently playing video when changing slides
    if (playingVideoId) {
      const video = videos.find(v => v.id === playingVideoId);
      if (video && video.type === 'wistia') {
        const iframe = document.querySelector(`iframe[name="wistia_embed_${playingVideoId}"]`);
        if (iframe && iframe.contentWindow) {
          iframe.contentWindow.postMessage({
            method: 'pause',
            value: true
          }, '*');
        }
      }
      // YouTube pause logic would go here
    }
    setPlayingVideoId(null);
    setActiveIndex((prev) => (prev === videos.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    // Pause currently playing video when changing slides
    if (playingVideoId) {
      const video = videos.find(v => v.id === playingVideoId);
      if (video && video.type === 'wistia') {
        const iframe = document.querySelector(`iframe[name="wistia_embed_${playingVideoId}"]`);
        if (iframe && iframe.contentWindow) {
          iframe.contentWindow.postMessage({
            method: 'pause',
            value: true
          }, '*');
        }
      }
      // YouTube pause logic would go here
    }
    setPlayingVideoId(null);
    setActiveIndex((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
  };

  // Add event listener for Wistia play events
  useEffect(() => {
    const handleMessage = (event) => {
      // Check if it's a Wistia play event
      if (event.data && event.data.event === 'play') {
        const videoIdMatch = event.origin.includes('wistia') && 
                            event.data.media && 
                            event.data.media.hashedId;
        if (videoIdMatch) {
          handlePlay(event.data.media.hashedId);
        }
      }
    };

    window.addEventListener('message', handleMessage);
    
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  // Load Wistia script once
  useEffect(() => {
    if (!document.querySelector('script[src*="wistia.com/assets/external/E-v1.js"]')) {
      const script = document.createElement('script');
      script.src = 'https://fast.wistia.com/assets/external/E-v1.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  // Filter videos for mobile (show all 4 on desktop, but carousel on mobile)
  const desktopVideos = videos;
  const mobileVideos = videos;

  return (
    <section className="w-full bg-gradient-to-b from-white to-gray-50 py-10 md:py-10 lg:py-10 max-[470px]:py-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Desktop Grid - 4 videos in a row */}
        <div className="hidden lg:grid lg:grid-cols-4 gap-6">
          {desktopVideos.map((video, index) => (
            <div key={`${video.type}-${video.id}`} className="group">
              <div className="relative overflow-hidden rounded-2xl shadow-xl transition-all duration-300 group-hover:shadow-2xl h-full">
                {video.type === 'wistia' ? (
                  <WistiaVideo 
                    videoId={video.id} 
                    paddingPercentage={video.padding}
                    isActive={playingVideoId === video.id}
                    onPlay={handlePlay}
                  />
                ) : (
                  <YouTubeVideo videoId={video.id} />
                )}
              </div>
              {/* Optional: Add title below each video */}
              {/* <div className="mt-4 text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {video.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {video.type === 'wistia' ? 'Client Story' : 'YouTube Video'}
                </p>
              </div> */}
            </div>
          ))}
        </div>

        {/* Mobile Carousel - Shows all videos in carousel */}
        <div className="lg:hidden">
          <div className="relative">
            {/* Video Container */}
            <div className="relative h-[400px] sm:h-[450px] rounded-2xl overflow-hidden shadow-xl">
              {mobileVideos[activeIndex].type === 'wistia' ? (
                <WistiaVideo 
                  videoId={mobileVideos[activeIndex].id} 
                  paddingPercentage={mobileVideos[activeIndex].padding}
                  isActive={playingVideoId === mobileVideos[activeIndex].id}
                  onPlay={handlePlay}
                />
              ) : (
                <YouTubeVideo videoId={mobileVideos[activeIndex].id} />
              )}
            </div>

            {/* Carousel Controls */}
            <div className="flex justify-between items-center mt-6">
              <button
                onClick={prevSlide}
                className="flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-md hover:shadow-lg hover:bg-gray-50 transition-all"
                aria-label="Previous video"
              >
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Indicators */}
              <div className="flex space-x-2">
                {mobileVideos.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      // Pause current video when changing slides
                      if (playingVideoId) {
                        const video = videos.find(v => v.id === playingVideoId);
                        if (video && video.type === 'wistia') {
                          const iframe = document.querySelector(`iframe[name="wistia_embed_${playingVideoId}"]`);
                          if (iframe && iframe.contentWindow) {
                            iframe.contentWindow.postMessage({
                              method: 'pause',
                              value: true
                            }, '*');
                          }
                        }
                      }
                      setPlayingVideoId(null);
                      setActiveIndex(index);
                    }}
                    className={`w-3 h-3 rounded-full transition-colors ${index === activeIndex ? 'bg-teal-600' : 'bg-gray-300'}`}
                    aria-label={`Go to video ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-md hover:shadow-lg hover:bg-gray-50 transition-all"
                aria-label="Next video"
              >
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Video Title and Status */}
            <div className="mt-6 text-center">
              {/* <div className="flex items-center justify-center gap-3 mb-2">
                <h3 className="text-xl font-semibold text-gray-900">
                  {mobileVideos[activeIndex].title}
                </h3>
                {playingVideoId === mobileVideos[activeIndex].id && mobileVideos[activeIndex].type === 'wistia' && (
                  <div className="inline-flex items-center text-sm text-teal-600 font-medium">
                    <span className="flex h-2 w-2 mr-1">
                      <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-teal-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-600"></span>
                    </span>
                    Playing
                  </div>
                )}
              </div> */}
              {/* <p className="text-gray-600">
                Video {activeIndex + 1} of {mobileVideos.length} • {mobileVideos[activeIndex].type === 'wistia' ? 'Click play button to watch' : 'YouTube Video'}
              </p> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}