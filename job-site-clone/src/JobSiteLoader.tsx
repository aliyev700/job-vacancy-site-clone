import React, { useState, useEffect } from 'react';

export default function JobLoader() {
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(0);

  const steps = ['Vakansiyalar axtarılır...', 'Məlumatların təhlili...', 'Təkliflərin seçilməsi...', 'Demək olar ki, hazırdır...'];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => (prev >= 100 ? 0 : prev + 1));
    }, 30);

    const stepTimer = setInterval(() => {
      setStep(prev => (prev + 1) % steps.length);
    }, 1500);

    return () => {
      clearInterval(timer);
      clearInterval(stepTimer);
    };
  }, []);

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        textAlign: 'center',
        background: 'rgba(255, 255, 255, 0.1)',
        padding: '60px 80px',
        borderRadius: '20px',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
      }}>
        
        {/* Иконка портфеля */}
        <div style={{
          width: '100px',
          height: '100px',
          margin: '0 auto 30px',
          position: 'relative'
        }}>
          <svg 
            width="100" 
            height="100" 
            viewBox="0 0 100 100"
            style={{
              animation: 'bounce 2s ease-in-out infinite'
            }}
          >
            <rect x="10" y="35" width="80" height="50" rx="5" fill="white" opacity="0.9"/>
            <rect x="35" y="20" width="30" height="20" rx="3" fill="white" opacity="0.9"/>
            <rect x="42" y="50" width="16" height="10" rx="2" fill="#667eea"/>
          </svg>
        </div>

        {/* Текст */}
        <h2 style={{
          color: 'white',
          fontSize: '24px',
          marginBottom: '10px',
          fontWeight: '600'
        }}>
         Vakansiyalar Yuklenir
        </h2>

        <p style={{
          color: 'rgba(255, 255, 255, 0.8)',
          fontSize: '16px',
          marginBottom: '30px',
          minHeight: '24px'
        }}>
          {steps[step]}
        </p>

        {/* Прогресс бар */}
        <div style={{
          width: '300px',
          height: '8px',
          background: 'rgba(255, 255, 255, 0.2)',
          borderRadius: '10px',
          overflow: 'hidden',
          margin: '0 auto 15px'
        }}>
          <div style={{
            width: `${progress}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #60a5fa, #a78bfa)',
            borderRadius: '10px',
            transition: 'width 0.3s ease'
          }}/>
        </div>

        {/* Процент */}
        <div style={{
          color: 'white',
          fontSize: '18px',
          fontWeight: '600'
        }}>
          {progress}%
        </div>

        {/* Точки */}
        <div style={{
          display: 'flex',
          gap: '8px',
          justifyContent: 'center',
          marginTop: '30px'
        }}>
          {[0, 1, 2, 3].map(i => (
            <div
              key={i}
              style={{
                width: i === step ? '24px' : '8px',
                height: '8px',
                background: i === step ? 'white' : 'rgba(255, 255, 255, 0.4)',
                borderRadius: '10px',
                transition: 'all 0.3s ease'
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-15px);
          }
        }
      `}</style>
    </div>
  );
}