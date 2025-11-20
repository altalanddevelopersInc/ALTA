
import React, { useState, useRef, useEffect } from 'react';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import { GoogleGenAI } from "@google/genai";

interface ProjectMedia {
  type: 'image' | 'video';
  url: string;
  altText?: string;
}

interface Project {
  id: number;
  title: string;
  description: string;
  media: ProjectMedia[];
}

const initialProjects: Project[] = [
  {
    id: 1,
    title: 'PROJECT 1',
    description: 'TEST',
    media: [
        { type: 'image', url: 'https://image2url.com/images/1763546608507-c73a25d7-6cb8-4b13-85f4-5f33adbe7bcd.jpg', altText: 'TEST'},
        { type: 'image', url: 'https://image2url.com/images/1763546745995-cfa2afdf-2ee8-485c-acc6-ae7ed41e4e18.jpg', altText: 'TEST'},
        { type: 'image', url: 'https://image2url.com/images/1763351095225-9b1a0290-ed7d-4a30-8959-33ea5814862c.jpg', altText: 'Contemporary office building exterior'},
    ],
  },
  {
    id: 2,
    title: 'PROJECT 2',
    description:  'TEST',
    media: [
        { type: 'image', url: 'https://image2url.com/images/1763546608507-c73a25d7-6cb8-4b13-85f4-5f33adbe7bcd.jpg', altText: 'Skyscraper detail showing glass panels'},
        { type: 'image', url: 'https://image2url.com/images/1763546745995-cfa2afdf-2ee8-485c-acc6-ae7ed41e4e18.jpg', altText: 'Geometric building design elements'},
        { type: 'image', url: 'https://image2url.com/images/1763351095225-9b1a0290-ed7d-4a30-8959-33ea5814862c.jpg', altText: 'Corporate headquarters building day view'},
    ],
  },
  {
    id: 3,
    title: 'PROJECT 3',
    description: 'TEST.',
    media: [
        { type: 'image', url: 'https://image2url.com/images/1763546608507-c73a25d7-6cb8-4b13-85f4-5f33adbe7bcd.jpg', altText: 'Urban development project overview'},
        { type: 'image', url: 'https://image2url.com/images/1763546745995-cfa2afdf-2ee8-485c-acc6-ae7ed41e4e18.jpg', altText: 'Modern architectural lines and curves'},
        { type: 'image', url: 'https://image2url.com/images/1763351095225-9b1a0290-ed7d-4a30-8959-33ea5814862c.jpg', altText: 'Glass facade reflecting clouds'},
    ],
  },
  {
    id: 4,
    title: 'PROJECT 4',
    description: 'TEST',
    media: [
        { type: 'image', url: 'https://image2url.com/images/1763546608507-c73a25d7-6cb8-4b13-85f4-5f33adbe7bcd.jpg', altText: 'High-rise building construction detail'},
        { type: 'image', url: 'https://image2url.com/images/1763351095225-9b1a0290-ed7d-4a30-8959-33ea5814862c.jpg', altText: 'Commercial complex exterior shot'},
         { type: 'image', url: 'https://image2url.com/images/1763546745995-cfa2afdf-2ee8-485c-acc6-ae7ed41e4e18.jpg', altText: 'Sleek modern architecture design'},
    ],
  },
  {
   id: 5,
    title: 'PROJECT 5',
    description: 'TEST',
    media: [
        { type: 'image', url: 'https://image2url.com/images/1763546745995-cfa2afdf-2ee8-485c-acc6-ae7ed41e4e18.jpg', altText: 'Sleek modern architecture design'},
        { type: 'image', url: 'https://image2url.com/images/1763351095225-9b1a0290-ed7d-4a30-8959-33ea5814862c.jpg', altText: 'Commercial complex exterior shot'},
        { type: 'image', url: 'https://image2url.com/images/1763546608507-c73a25d7-6cb8-4b13-85f4-5f33adbe7bcd.jpg', altText: 'High-rise building construction detail'},
    ]
  }
];

const ProjectMediaItem: React.FC<{ media: ProjectMedia; isVisible: boolean; alt: string }> = ({ media, isVisible, alt }) => {
    if (media.type === 'image') {
        return <img src={media.url} alt={alt} className="w-full h-full object-cover" loading="lazy" />;
    }

    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(true);
    const [volume, setVolume] = useState(1);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        if (isVisible) {
            video.play().catch(error => {
                console.error("Video autoplay was prevented:", error);
                setIsPlaying(false);
            });
        } else {
            video.pause();
        }
    }, [isVisible]);
    
    const handlePlayPause = () => {
        const video = videoRef.current;
        if (!video) return;
        if (video.paused) video.play();
        else video.pause();
    };

    const handleMuteToggle = () => {
        const video = videoRef.current;
        if (!video) return;
        video.muted = !video.muted;
    };
    
    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const video = videoRef.current;
        if (!video) return;
        video.volume = parseFloat(e.target.value);
    };

    return (
        <div className="relative w-full h-full group/video bg-black">
            <video
                ref={videoRef}
                className="w-full h-full object-contain"
                loop
                playsInline
                autoPlay
                muted
                aria-label={alt}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onVolumeChange={() => {
                    if (videoRef.current) {
                        setVolume(videoRef.current.volume);
                        setIsMuted(videoRef.current.muted || videoRef.current.volume === 0);
                    }
                }}
            >
              <source src={media.url} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between p-2 bg-gradient-to-t from-black/70 to-transparent opacity-0 translate-y-4 group-hover/video:opacity-100 group-hover/video:translate-y-0 transition-all duration-300 ease-in-out">
                <button onClick={handlePlayPause} className="text-white p-1.5 rounded-full hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white" aria-label={isPlaying ? "Pause video" : "Play video"}>
                    {isPlaying ? (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
                    ) : (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                    )}
                </button>
                
                <div className="flex items-center space-x-2">
                    <button onClick={handleMuteToggle} className="text-white p-1.5 rounded-full hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white" aria-label={isMuted ? "Unmute video" : "Mute video"}>
                        {isMuted ? (
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" /></svg>
                        ) : (
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" /></svg>
                        )}
                    </button>
                    <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={isMuted ? 0 : volume}
                        onChange={handleVolumeChange}
                        className="w-20 h-1.5 bg-white/30 rounded-full appearance-none cursor-pointer accent-white"
                        aria-label="Volume control"
                    />
                </div>
            </div>
        </div>
    );
};

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const cardRef = useRef<HTMLDivElement>(null);
    const isVisible = useIntersectionObserver(cardRef, { threshold: 0.1, triggerOnce: true });

    const goToPrevious = (e: React.MouseEvent) => {
        e.stopPropagation();
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? project.media.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    };

    const goToNext = (e: React.MouseEvent) => {
        e.stopPropagation();
        const isLastSlide = currentIndex === project.media.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    };
    
    const handleCardClick = () => {
        cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    return (
        <div 
            ref={cardRef}
            onClick={handleCardClick}
            className={`bg-white rounded-lg overflow-hidden shadow-lg group transform transition-all duration-700 ease-out hover:-translate-y-2 hover:shadow-2xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'} cursor-pointer`}
            style={{ transitionDelay: `${index * 150}ms` }}
        >
            <div className="relative h-64 bg-gray-200 overflow-hidden">
                {project.media.length === 0 ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-100 text-gray-500">
                         <svg className="animate-spin h-10 w-10 text-[#6b0000] mb-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <p className="text-sm font-medium animate-pulse">Generating AI Visualization...</p>
                    </div>
                ) : (
                    <>
                        {/* Media Display with Cross-Zoom Effect */}
                        {project.media.map((mediaItem, index) => (
                            <div 
                                key={index} 
                                className={`absolute top-0 left-0 w-full h-full transition-all duration-700 ease-in-out transform ${
                                    index === currentIndex 
                                    ? 'opacity-100 scale-100 z-10' 
                                    : 'opacity-0 scale-110 z-0 pointer-events-none'
                                }`}
                            >
                                <ProjectMediaItem 
                                    media={mediaItem} 
                                    isVisible={index === currentIndex} 
                                    alt={mediaItem.altText || `${project.title} - view ${index + 1}`} 
                                />
                            </div>
                        ))}
                        
                        {/* Gradient Overlay for Text Contrast on Bottom */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20"></div>
                        
                        {/* Navigation Arrows */}
                        {project.media.length > 1 && (
                            <>
                                <button onClick={goToPrevious} className="absolute top-1/2 left-2 z-30 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white" aria-label="Previous image">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                                </button>
                                <button onClick={goToNext} className="absolute top-1/2 right-2 z-30 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white" aria-label="Next image">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                                </button>
                            </>
                        )}

                        {/* Dot Indicators */}
                        {project.media.length > 1 && (
                            <div className="absolute bottom-4 left-1/2 z-30 -translate-x-1/2 flex space-x-2">
                                {project.media.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={(e) => { e.stopPropagation(); setCurrentIndex(index); }}
                                        className={`w-2.5 h-2.5 rounded-full transition-all duration-300 shadow-sm ${currentIndex === index ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'}`}
                                        aria-label={`Go to image ${index + 1}`}
                                    ></button>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
            <div className="p-6 relative z-30 bg-white">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
                <p className="text-gray-600">{project.description}</p>
            </div>
        </div>
    );
};

const Projects: React.FC = () => {
  const [projectsList, setProjectsList] = useState<Project[]>(initialProjects);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const isTitleVisible = useIntersectionObserver(titleRef, { threshold: 0.2, triggerOnce: true });

  useEffect(() => {
    const generateImages = async () => {
        const projectsToGenerate = projectsList.filter(p => p.media.length === 0);
        if (projectsToGenerate.length === 0) return;

        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

        for (const project of projectsToGenerate) {
            try {
                const response = await ai.models.generateImages({
                    model: 'imagen-4.0-generate-001',
                    prompt: `Architectural visualization of ${project.title}. ${project.description}. Photorealistic, bright sunny day, professional architectural photography, high resolution.`,
                    config: {
                        numberOfImages: 1,
                        outputMimeType: 'image/jpeg',
                        aspectRatio: '4:3',
                    },
                });

                const base64 = response.generatedImages?.[0]?.image?.imageBytes;
                if (base64) {
                    const newMedia: ProjectMedia = {
                        type: 'image',
                        url: `data:image/jpeg;base64,${base64}`,
                        altText: `AI generated visualization for ${project.title}`
                    };

                    setProjectsList(currentList => 
                        currentList.map(p => 
                            p.id === project.id ? { ...p, media: [newMedia] } : p
                        )
                    );
                }
            } catch (err) {
                console.error("Error generating image for project", project.id, err);
            }
        }
    };

    generateImages();
  }, []); // Run once on mount

  return (
    <section 
      className="py-24 bg-gray-50"
      aria-labelledby="projects-title"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 id="projects-title" ref={titleRef} className={`text-3xl md:text-4xl font-bold text-gray-800 transition-all duration-700 ease-out ${isTitleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>Our Signature Projects</h2>
          <p className="text-lg text-gray-600 mt-2">A Showcase of Our Commitment to Excellence</p>
          <div className="w-24 h-1 bg-[#6b0000] mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsList.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
