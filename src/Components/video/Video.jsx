import React, { useEffect, useRef, useState } from 'react';
import './Video.css';
import videoFile from '../../assets/video/Un camino hacia la intervención pedagógica moderna..mp4';

const Video = () => {
  const videoRef = useRef(null);
  const [videoSrc, setVideoSrc] = useState(videoFile);

  useEffect(() => {
    // Verificar que el video se cargó correctamente
    console.log('Video src:', videoSrc);
    
    // Intentar reproducir el video
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log('Autoplay bloqueado:', error);
      });
    }
  }, [videoSrc]);

  return (
    <div className="video-container">
      <video 
        ref={videoRef}
        className="video-player" 
        controls 
        autoPlay 
        playsInline
        onLoadedMetadata={() => {
          console.log('Video metadata cargada');
        }}
        onCanPlay={() => {
          console.log('Video listo para reproducir');
        }}
        onError={(e) => {
          console.error('Error al cargar el video:', e);
          console.error('Video src intentado:', videoSrc);
        }}
      >
        <source src={videoSrc} type="video/mp4" />
        Tu navegador no soporta la reproducción de video.
      </video>
    </div>
  );
};

export default Video;

