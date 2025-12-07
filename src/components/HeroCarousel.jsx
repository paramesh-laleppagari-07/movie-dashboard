import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ArrowCircleLeftIcon from '@mui/icons-material/ArrowCircleLeft';
import ArrowCircleRightIcon from '@mui/icons-material/ArrowCircleRight';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import VisibilityIcon from '@mui/icons-material/Visibility';
import "../styles/components/HeroCarousel.css";

export default function HeroCarousel() {
  const navigate = useNavigate();
  
  const slides = [
    { id: 1, 
      title: 'Avatar: The Way of Water', 
      image:'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExcWk1dHYweXA2NW9zNXlqNmRvcWsxNWp3OGdlYnpwc2N1dmYyYjkybCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/NU524hbWFkVS0i38cQ/giphy.gif',
      trailer: 'https://www.youtube.com/embed/5PSNL1qE6VY' },
    { id: 2, 
      title: 'Avengers: Endgame',
      image: 'https://wallpaperaccess.com/full/1089104.png', 
      trailer: 'https://www.youtube.com/embed/TcMBFSGVi1c' },
    { id: 3, 
      title: 'Baahubali 2 the conclusion', 
      image: 'https://wallpapercave.com/wp/wp3989411.jpg', 
      trailer: 'https://www.youtube.com/embed/sOEg_YZQsTI' },
    { id: 4, 
      title: 'The Dark Knight', 
      image: 'https://media.giphy.com/media/xrnnVBKO0yLeM/giphy.gif', 
      trailer: 'https://www.youtube.com/embed/EXeTwQWrcwY' },
    { id: 5, 
      title: 'Inception', 
      image: 'https://wallpaperaccess.com/full/1264682.jpg', 
      trailer: 'https://www.youtube.com/embed/YoHD9XEInc0' }
  ];

  const [index, setIndex] = useState(0);
  const [showTrailer, setShowTrailer] = useState(false);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const handlePrev = () => setIndex((index - 1 + slides.length) % slides.length);
  const handleNext = () => setIndex((index + 1) % slides.length);

  return (
    <div className="hero">
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className={`slide ${i === index ? "active" : ""}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="overlay">
            <h1>{slide.title}</h1>
            <div className="hero-buttons">
              <button className="btn-trailer" onClick={() => setShowTrailer(true)}>
                <PlayArrowIcon /> Watch Trailer
              </button>
              {/* <button className="btn-details" onClick={() => navigate(`/movie/${slide.id}`)}>
                <VisibilityIcon /> View Details
              </button> */}
            </div>
          </div>
        </div>
      ))}

      {/* Left/Right Arrows */}
      <ArrowCircleLeftIcon className="arrow left" onClick={handlePrev} />
      <ArrowCircleRightIcon className="arrow right" onClick={handleNext} />

      {/* Trailer Modal */}
      {showTrailer && (
        <div className="trailer-modal" onClick={() => setShowTrailer(false)}>
          <div className="trailer-content" onClick={e => e.stopPropagation()}>
            <iframe
              width="800"
              height="450"
              src={slides[index].trailer}
              title="Trailer"
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>
            <button className="btn-close" onClick={() => setShowTrailer(false)}>X</button>
          </div>
        </div>
      )}
    </div>
  );
}
