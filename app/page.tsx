"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const phrases = [
  "Nu",
  "Sigur imputito?",
  "Chiar vrei asta?",
  "Gândește-te bine!",
  "Îmi frângi inimioara puto 💔",
  "O să pling...",
  "Esti rea!",
  "Te rog?",
  "Mhm, m-am supărat!",
  "ZI BA DAAAAAAAAA! 😢",
];

export default function Home() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const yesButtonScale = 1 + noCount * 0.2;
  const basePx = 24;
  const calculatedFontSize = Math.min(basePx * yesButtonScale, 150);

  const [hearts, setHearts] = useState<{ id: number; left: number; delay: number }[]>([]);
  
  useEffect(() => {
    const newHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
    }));
    setHearts(newHearts);
  }, []);

  function handleNoClick() {
    setNoCount(noCount + 1);
  }

  function getNoButtonText() {
    return phrases[Math.min(noCount, phrases.length - 1)];
  }

  // FIX AICI: Am schimbat 'h-48 md:h-64' cu dimensiuni fixe și min-height
  const galleryImageWrapperClass = "relative w-full aspect-square rounded-xl overflow-hidden shadow-lg transition duration-300 border-2 border-white hover:z-10 hover:scale-105 bg-transparent";

  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen p-4 overflow-x-hidden overflow-y-hidden text-center selection:bg-rose-200">
      
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="heart-bg text-rose-300 text-2xl absolute pointer-events-none"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            fontSize: `${Math.random() * 20 + 10}px`
          }}
        >
          ❤️
        </div>
      ))}

      {yesPressed ? (
        // --- ECRANUL DE SUCCES ---
        <div className="z-10 animate-fade-in flex flex-col items-center gap-6 py-10">
          <h1 className="font-vibes text-6xl md:text-8xl text-red-600 drop-shadow-sm leading-tight">
            Yaaay! Te iubesc! ❤️
          </h1>
          <p className="text-xl md:text-2xl text-rose-800 font-medium max-w-lg">
            Puiutu meu mic
          </p>
          
          {/* FIX AICI: Container cu dimensiuni fixe și min-height */}
          <div className="relative w-80 md:w-[500px] aspect-square rounded-2xl overflow-hidden border-2 md:border-8 border-white shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 mx-auto flex-shrink-0 bg-gray-50">
            <img
              src="/noi.jpeg"
              alt="Noi doi"
              className="w-full h-full object-cover md:object-contain object-center"
            />
          </div>
          
          <div className="mt-8 text-rose-500 text-lg font-vibes">
            Abia astept sa te vad imputito! 🌹
          </div>
        </div>
      ) : (
        // --- ECRANUL CU ÎNTREBAREA ---
        <div className="z-10 flex flex-col items-center gap-8 w-full max-w-4xl my-auto">
          
          <h1 className="font-vibes text-5xl md:text-7xl text-red-600 drop-shadow-sm mb-2 leading-tight px-2">
            Vrei să fii My Valentine? 🌹
          </h1>

          {/* Galeria Foto - FIX AICI */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full md:w-11/12 mb-4 px-4">
             <div className={`${galleryImageWrapperClass} -rotate-2`}>
              <Image 
                src="/eu_stecher.jpeg" 
                alt="Eu" 
                fill 
                className="object-cover md:object-contain object-center"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
             <div className={`${galleryImageWrapperClass} rotate-3 translate-y-4`}>
              <Image 
                src="/ea_boom.jpeg" 
                alt="Ea" 
                fill 
                className="object-cover md:object-contain object-top md:object-center"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
            <div className={`${galleryImageWrapperClass} -rotate-1`}>
              <Image 
                src="/eu.jpeg" 
                alt="Eu" 
                fill 
                className="object-cover md:object-contain object-center"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
            <div className={`${galleryImageWrapperClass} rotate-2 translate-y-4`}>
              <Image 
                src="/ea.jpeg" 
                alt="Ea" 
                fill 
                className="object-cover md:object-contain object-top md:object-center"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          </div>

          {/* Zona de Butoane */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-4 min-h-[100px]">
            <button
              className={`bg-red-500 hover:bg-red-600 text-white font-bold rounded-full shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 ${yesPressed ? 'hidden' : ''}`}
              style={{ 
                fontSize: `${calculatedFontSize}px`, 
                padding: `${calculatedFontSize / 2}px ${calculatedFontSize}px`,
                maxWidth: '90vw',
                whiteSpace: 'nowrap'
              }}
              onClick={() => setYesPressed(true)}
            >
              DA! 😍
            </button>

            <button
              onClick={handleNoClick}
              className={`bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 px-6 rounded-full shadow-md transition-all duration-300 text-xl ${yesPressed ? 'hidden' : ''}`}
            >
              {noCount === 0 ? "Nu" : getNoButtonText()}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}