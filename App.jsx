import React, { useState, useEffect, useRef } from 'react';
import { RotateCcw, Home, Check, Sparkles, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import castleImage from './assets/castelo_encantado_detalhado.png';
import forestImage from './assets/floresta_magica_detalhada.png';
import './App.css';

const PaintByNumbersGame = () => {
  const [currentLevel, setCurrentLevel] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [paintedAreas, setPaintedAreas] = useState({});
  const [completedLevels, setCompletedLevels] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isGameFinished, setIsGameFinished] = useState(false);
  const [isLevelLoading, setIsLevelLoading] = useState(false);
  const [showLevelCompletedModal, setShowLevelCompletedModal] = useState(false);
  const svgRef = useRef(null);

  // Paleta de cores expandida e mais vibrante para crianças
  const colors = [
    { id: 1, color: '#FF69B4', name: 'Rosa Vibrante' },
    { id: 2, color: '#87CEEB', name: 'Azul Céu' },
    { id: 3, color: '#98FB98', name: 'Verde Menta' },
    { id: 4, color: '#FFD700', name: 'Amarelo Ouro' },
    { id: 5, color: '#FFA500', name: 'Laranja' },
    { id: 6, color: '#FF6347', name: 'Vermelho Tomate' },
    { id: 7, color: '#9370DB', name: 'Roxo Médio' },
    { id: 8, color: '#20B2AA', name: 'Verde Água' },
    { id: 9, color: '#F0E68C', name: 'Cáqui' },
    { id: 10, color: '#DDA0DD', name: 'Ameixa' },
    { id: 11, color: '#CD853F', name: 'Marrom Peru' },
    { id: 12, color: '#4169E1', name: 'Azul Real' },
    { id: 13, color: '#32CD32', name: 'Verde Lima' },
    { id: 14, color: '#FF1493', name: 'Rosa Profundo' },
    { id: 15, color: '#00CED1', name: 'Turquesa Escuro' },
  ];

  const levels = [
    {
      id: 1,
      name: 'Castelo dos Sonhos',
      description: 'Um majestoso castelo encantado com torres altas e bandeiras coloridas!',
      previewImage: castleImage,
      svg: `
        <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Céu com nuvens -->
          <rect id="sky" x="0" y="0" width="400" height="200" fill="#F0F8FF"/>
          <ellipse id="cloud1" cx="80" cy="50" rx="25" ry="15" fill="#FFFFFF"/>
          <ellipse id="cloud2" cx="320" cy="70" rx="30" ry="18" fill="#FFFFFF"/>
          
          <!-- Montanhas ao fundo -->
          <path id="mountain1" d="M0 200L80 120L160 200Z" fill="#D3D3D3"/>
          <path id="mountain2" d="M240 200L320 130L400 200Z" fill="#D3D3D3"/>
          
          <!-- Corpo principal do castelo -->
          <rect id="castle-main" x="120" y="180" width="160" height="120" fill="#F5DEB3"/>
          
          <!-- Torres laterais -->
          <rect id="tower-left" x="80" y="150" width="50" height="150" fill="#DEB887"/>
          <rect id="tower-right" x="270" y="150" width="50" height="150" fill="#DEB887"/>
          
          <!-- Torre central -->
          <rect id="tower-center" x="175" y="120" width="50" height="180" fill="#DEB887"/>
          
          <!-- Tetos das torres -->
          <path id="roof-left" d="M75 150L105 100L135 150Z" fill="#8B4513"/>
          <path id="roof-right" d="M265 150L295 100L325 150Z" fill="#8B4513"/>
          <path id="roof-center" d="M170 120L200 70L230 120Z" fill="#8B4513"/>
          
          <!-- Bandeiras -->
          <rect id="flag1" x="200" y="70" width="15" height="10" fill="#FF0000"/>
          <rect id="flag2" x="105" y="100" width="12" height="8" fill="#0000FF"/>
          <rect id="flag3" x="295" y="100" width="12" height="8" fill="#00FF00"/>
          
          <!-- Porta principal -->
          <path id="door" d="M180 250L220 250L220 300L200 300Q180 300 180 280Z" fill="#8B4513"/>
          <circle id="door-handle" cx="210" cy="275" r="3" fill="#FFD700"/>
          
          <!-- Janelas -->
          <rect id="window1" x="140" y="200" width="20" height="25" fill="#87CEEB"/>
          <rect id="window2" x="240" y="200" width="20" height="25" fill="#87CEEB"/>
          <rect id="window3" x="95" y="180" width="15" height="20" fill="#87CEEB"/>
          <rect id="window4" x="285" y="180" width="15" height="20" fill="#87CEEB"/>
          <rect id="window5" x="190" y="150" width="15" height="20" fill="#87CEEB"/>
          
          <!-- Ponte levadiça -->
          <rect id="bridge" x="160" y="290" width="80" height="10" fill="#CD853F"/>
          
          <!-- Grama -->
          <rect id="grass" x="0" y="300" width="400" height="100" fill="#228B22"/>
          
          <!-- Flores decorativas -->
          <circle id="flower1" cx="50" cy="320" r="8" fill="#FF69B4"/>
          <circle id="flower2" cx="350" cy="330" r="8" fill="#FFD700"/>
          <circle id="flower3" cx="30" cy="350" r="6" fill="#9370DB"/>
          <circle id="flower4" cx="370" cy="360" r="6" fill="#FF6347"/>
          
          <!-- Números para colorir -->
          <text x="200" y="140" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#000" text-anchor="middle">2</text>
          <text x="200" y="240" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#000" text-anchor="middle">9</text>
          <text x="105" y="225" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#000" text-anchor="middle">11</text>
          <text x="295" y="225" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#000" text-anchor="middle">11</text>
          <text x="200" y="180" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#000" text-anchor="middle">11</text>
          <text x="200" y="125" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#000" text-anchor="middle">7</text>
          <text x="105" y="135" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#000" text-anchor="middle">7</text>
          <text x="295" y="135" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#000" text-anchor="middle">7</text>
          <text x="200" y="275" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#000" text-anchor="middle">11</text>
          <text x="150" y="215" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#000" text-anchor="middle">2</text>
          <text x="250" y="215" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#000" text-anchor="middle">2</text>
          <text x="200" y="350" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#000" text-anchor="middle">13</text>
          <text x="50" y="335" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#000" text-anchor="middle">1</text>
          <text x="350" y="345" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#000" text-anchor="middle">4</text>
        </svg>
      `,
      areas: [
        { id: 'sky', correct: 2 },
        { id: 'castle-main', correct: 9 },
        { id: 'tower-left', correct: 11 },
        { id: 'tower-right', correct: 11 },
        { id: 'tower-center', correct: 11 },
        { id: 'roof-left', correct: 7 },
        { id: 'roof-right', correct: 7 },
        { id: 'roof-center', correct: 7 },
        { id: 'door', correct: 11 },
        { id: 'window1', correct: 2 },
        { id: 'window2', correct: 2 },
        { id: 'grass', correct: 13 },
        { id: 'flower1', correct: 1 },
        { id: 'flower2', correct: 4 },
      ]
    },
    {
      id: 2,
      name: 'Floresta Encantada',
      description: 'Uma floresta mágica cheia de cogumelos coloridos e animais fofos!',
      previewImage: forestImage,
      svg: `
        <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Céu -->
          <rect id="sky" x="0" y="0" width="400" height="180" fill="#87CEEB"/>
          
          <!-- Sol -->
          <circle id="sun" cx="350" cy="50" r="25" fill="#FFD700"/>
          
          <!-- Árvores grandes -->
          <ellipse id="tree1-crown" cx="100" cy="120" rx="40" ry="50" fill="#228B22"/>
          <rect id="tree1-trunk" x="90" y="170" width="20" height="60" fill="#8B4513"/>
          
          <ellipse id="tree2-crown" cx="300" cy="110" rx="45" ry="55" fill="#32CD32"/>
          <rect id="tree2-trunk" x="285" y="165" width="25" height="65" fill="#A0522D"/>
          
          <!-- Árvore menor -->
          <ellipse id="tree3-crown" cx="200" cy="140" rx="30" ry="40" fill="#228B22"/>
          <rect id="tree3-trunk" x="190" y="180" width="18" height="50" fill="#8B4513"/>
          
          <!-- Arbustos -->
          <ellipse id="bush1" cx="50" cy="200" rx="25" ry="20" fill="#9ACD32"/>
          <ellipse id="bush2" cx="350" cy="210" rx="30" ry="25" fill="#9ACD32"/>
          
          <!-- Cogumelos grandes -->
          <ellipse id="mushroom1-cap" cx="80" cy="250" rx="20" ry="15" fill="#FF6347"/>
          <rect id="mushroom1-stem" x="75" y="250" width="10" height="25" fill="#F5DEB3"/>
          <circle id="mushroom1-spot1" cx="75" cy="245" r="3" fill="#FFFFFF"/>
          <circle id="mushroom1-spot2" cx="85" cy="250" r="2" fill="#FFFFFF"/>
          
          <ellipse id="mushroom2-cap" cx="320" cy="260" rx="25" ry="18" fill="#9370DB"/>
          <rect id="mushroom2-stem" x="312" y="260" width="15" height="30" fill="#F5DEB3"/>
          <circle id="mushroom2-spot1" cx="315" cy="255" r="4" fill="#FFFFFF"/>
          <circle id="mushroom2-spot2" cx="325" cy="260" r="3" fill="#FFFFFF"/>
          
          <!-- Cogumelos pequenos -->
          <ellipse id="mushroom3-cap" cx="150" cy="280" rx="12" ry="10" fill="#FF69B4"/>
          <rect id="mushroom3-stem" x="147" y="280" width="6" height="15" fill="#F5DEB3"/>
          
          <ellipse id="mushroom4-cap" cx="250" cy="275" rx="15" ry="12" fill="#FFD700"/>
          <rect id="mushroom4-stem" x="245" y="275" width="8" height="18" fill="#F5DEB3"/>
          
          <!-- Coelho fofo -->
          <ellipse id="rabbit-body" cx="180" cy="270" rx="15" ry="20" fill="#F5F5F5"/>
          <circle id="rabbit-head" cx="180" cy="250" r="12" fill="#F5F5F5"/>
          <ellipse id="rabbit-ear1" cx="175" cy="240" rx="3" ry="8" fill="#F5F5F5"/>
          <ellipse id="rabbit-ear2" cx="185" cy="240" rx="3" ry="8" fill="#F5F5F5"/>
          <circle id="rabbit-tail" cx="165" cy="275" r="5" fill="#F5F5F5"/>
          
          <!-- Borboletas -->
          <ellipse id="butterfly1-wing1" cx="120" cy="100" rx="8" ry="12" fill="#FF69B4"/>
          <ellipse id="butterfly1-wing2" cx="130" cy="100" rx="8" ry="12" fill="#9370DB"/>
          
          <ellipse id="butterfly2-wing1" cx="280" cy="90" rx="6" ry="10" fill="#FFD700"/>
          <ellipse id="butterfly2-wing2" cx="288" cy="90" rx="6" ry="10" fill="#FF6347"/>
          
          <!-- Flores no chão -->
          <circle id="flower1-center" cx="60" cy="320" r="5" fill="#FFD700"/>
          <ellipse id="flower1-petal1" cx="55" cy="315" rx="4" ry="8" fill="#FF69B4"/>
          <ellipse id="flower1-petal2" cx="65" cy="315" rx="4" ry="8" fill="#FF69B4"/>
          <ellipse id="flower1-petal3" cx="55" cy="325" rx="4" ry="8" fill="#FF69B4"/>
          <ellipse id="flower1-petal4" cx="65" cy="325" rx="4" ry="8" fill="#FF69B4"/>
          
          <!-- Grama -->
          <rect id="grass" x="0" y="300" width="400" height="100" fill="#228B22"/>
          
          <!-- Caminho -->
          <ellipse id="path" cx="200" cy="350" rx="80" ry="20" fill="#DEB887"/>
          
          <!-- Números para colorir -->
          <text x="100" y="130" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#000" text-anchor="middle">13</text>
          <text x="300" y="120" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#000" text-anchor="middle">13</text>
          <text x="200" y="150" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#000" text-anchor="middle">13</text>
          <text x="100" y="200" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#000" text-anchor="middle">11</text>
          <text x="300" y="200" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#000" text-anchor="middle">11</text>
          <text x="80" y="255" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#000" text-anchor="middle">6</text>
          <text x="320" y="265" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#000" text-anchor="middle">7</text>
          <text x="180" y="260" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#000" text-anchor="middle">15</text>
          <text x="125" y="105" font-family="Arial, sans-serif" font-size="8" font-weight="bold" fill="#000" text-anchor="middle">1</text>
          <text x="284" y="95" font-family="Arial, sans-serif" font-size="8" font-weight="bold" fill="#000" text-anchor="middle">4</text>
          <text x="200" y="370" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#000" text-anchor="middle">13</text>
          <text x="60" y="330" font-family="Arial, sans-serif" font-size="8" font-weight="bold" fill="#000" text-anchor="middle">1</text>
        </svg>
      `,
      areas: [
        { id: 'sky', correct: 2 },
        { id: 'sun', correct: 4 },
        { id: 'tree1-crown', correct: 13 },
        { id: 'tree2-crown', correct: 13 },
        { id: 'tree3-crown', correct: 13 },
        { id: 'tree1-trunk', correct: 11 },
        { id: 'tree2-trunk', correct: 11 },
        { id: 'mushroom1-cap', correct: 6 },
        { id: 'mushroom2-cap', correct: 7 },
        { id: 'rabbit-body', correct: 15 },
        { id: 'butterfly1-wing1', correct: 1 },
        { id: 'butterfly2-wing1', correct: 4 },
        { id: 'grass', correct: 13 },
        { id: 'flower1-petal1', correct: 1 },
      ]
    }
  ];

  useEffect(() => {
    const handleResize = () => {
      const svg = svgRef.current;
      if (svg) {
        const parent = svg.parentElement;
        const width = parent.offsetWidth;
        svg.setAttribute('width', width);
        svg.setAttribute('height', width);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (currentLevel) {
      const currentLevelData = levels.find(l => l.id === currentLevel);
      if (currentLevelData && Object.keys(paintedAreas).length === currentLevelData.areas.length) {
        setIsGameFinished(true);
        setShowLevelCompletedModal(true);
        setShowConfetti(true);
        if (!completedLevels.includes(currentLevel)) {
          setCompletedLevels([...completedLevels, currentLevel]);
        }
      } else {
        setIsGameFinished(false);
      }
    }
  }, [paintedAreas, currentLevel, completedLevels, levels]);

  useEffect(() => {
    if (currentLevel) {
      // Aguarda um pequeno delay para garantir que o SVG foi renderizado
      const timer = setTimeout(() => {
        onSvgLoaded();
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [currentLevel]);

  const handleAreaClick = (areaId, correctColorId) => {
    if (selectedColor === null) {
      return;
    }

    if (selectedColor === correctColorId) {
      setPaintedAreas(prev => ({
        ...prev,
        [areaId]: selectedColor
      }));
    }
  };

  const resetLevel = () => {
    setPaintedAreas({});
    setSelectedColor(null);
    setIsGameFinished(false);
    setShowConfetti(false);
  };

  const handleSvgClick = (e) => {
    if (e.target.tagName.toLowerCase() === 'path' || 
        e.target.tagName.toLowerCase() === 'rect' || 
        e.target.tagName.toLowerCase() === 'circle' || 
        e.target.tagName.toLowerCase() === 'ellipse') {
      const areaId = e.target.id;
      if (areaId) {
        const currentLevelData = levels.find(l => l.id === currentLevel);
        const area = currentLevelData?.areas.find(a => a.id === areaId);
        if (area) {
          handleAreaClick(area.id, area.correct);
        }
      }
    }
  };

  const onSvgLoaded = () => {
    setIsLevelLoading(false);
    const svgElement = svgRef.current;
    if (svgElement) {
      svgElement.querySelectorAll('path, rect, circle, ellipse').forEach(element => {
        const areaId = element.id;
        if (areaId) {
          const area = levels.find(l => l.id === currentLevel)?.areas.find(a => a.id === areaId);
          if (area) {
            if (paintedAreas[areaId]) {
              element.style.fill = colors.find(c => c.id === paintedAreas[areaId])?.color;
            } else {
              element.style.fill = '#F8F9FA';
              element.style.stroke = '#E9ECEF';
              element.style.strokeWidth = '1';
            }
          }
        }
      });
      svgElement.addEventListener('click', handleSvgClick);
    }
  };

  const handleSelectLevel = (levelId) => {
    setCurrentLevel(levelId);
    setPaintedAreas({});
    setSelectedColor(null);
    setIsGameFinished(false);
    setShowConfetti(false);
    setShowLevelCompletedModal(false);
  };

  const handleBackToMenu = () => {
    setCurrentLevel(null);
    setShowConfetti(false);
  };

  const closeModal = () => {
    setShowLevelCompletedModal(false);
    setShowConfetti(false);
  };

  if (currentLevel === null) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-blue-300 flex flex-col items-center justify-center p-4 text-gray-800 font-sans relative overflow-hidden">
        {/* Elementos decorativos de fundo */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-300 rounded-full opacity-20 animate-bounce"></div>
          <div className="absolute top-32 right-20 w-16 h-16 bg-pink-300 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 left-32 w-24 h-24 bg-blue-300 rounded-full opacity-20 animate-bounce delay-1000"></div>
          <div className="absolute bottom-40 right-10 w-12 h-12 bg-green-300 rounded-full opacity-20 animate-pulse delay-500"></div>
        </div>

        <div className="text-center mb-8 z-10">
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="text-yellow-400 mr-2" size={40} />
            <h1 className="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent drop-shadow-lg">
              Colorindo Mágico
            </h1>
            <Sparkles className="text-yellow-400 ml-2" size={40} />
          </div>
          <p className="text-xl sm:text-2xl text-gray-700 font-medium max-w-2xl mx-auto">
            Descubra mundos encantados e pinte-os com suas cores favoritas!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl z-10">
          {levels.map(level => (
            <div
              key={level.id}
              onClick={() => handleSelectLevel(level.id)}
              className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 p-6 flex flex-col items-center cursor-pointer transform hover:scale-105 hover:-translate-y-2 group relative overflow-hidden"
            >
              {/* Efeito de brilho no hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              
              <div className="flex items-center mb-4">
                <Palette className="text-purple-500 mr-2" size={24} />
                <h2 className="text-2xl font-bold text-gray-800">{level.name}</h2>
              </div>
              
              <div className="w-full h-48 bg-gray-100 rounded-2xl overflow-hidden mb-4 shadow-inner">
                <img 
                  src={level.previewImage} 
                  alt={level.name}
                  className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              
              <p className="text-gray-600 text-center mb-4 text-sm leading-relaxed">
                {level.description}
              </p>
              
              <div className="flex items-center justify-center">
                {completedLevels.includes(level.id) ? (
                  <div className="flex items-center text-green-600 font-bold text-lg">
                    <Check className="mr-2 bg-green-100 rounded-full p-1" size={24} />
                    Completo!
                  </div>
                ) : (
                  <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-2 px-6 rounded-full shadow-lg transform transition-all duration-200 hover:scale-105">
                    Começar a Colorir
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const currentLevelData = levels.find(l => l.id === currentLevel);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-blue-300 flex flex-col items-center justify-between p-4 sm:p-6 text-gray-800 font-sans relative">
      {/* Confetti animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${1 + Math.random()}s`
              }}
            >
              <div className={`w-3 h-3 rounded-full ${
                ['bg-yellow-400', 'bg-pink-400', 'bg-blue-400', 'bg-green-400', 'bg-purple-400'][Math.floor(Math.random() * 5)]
              }`}></div>
            </div>
          ))}
        </div>
      )}

      <div className="absolute top-4 left-4 flex gap-2 z-10">
        <Button
          onClick={handleBackToMenu}
          className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all duration-200 hover:scale-110"
          title="Voltar ao menu"
        >
          <Home size={24} className="text-gray-700" />
        </Button>
        <Button
          onClick={resetLevel}
          className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all duration-200 hover:scale-110"
          title="Reiniciar nível"
        >
          <RotateCcw size={24} className="text-gray-700" />
        </Button>
      </div>

      <div className="flex flex-col items-center w-full max-w-4xl px-4 pt-20 pb-8 sm:pt-24 sm:pb-12">
        <div className="text-center mb-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent drop-shadow-lg mb-2">
            {currentLevelData?.name}
          </h1>
          <p className="text-gray-700 font-medium">
            {currentLevelData?.description}
          </p>
        </div>
        
        <div className="relative w-full aspect-square max-w-[400px] bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-4 sm:p-6 mb-6 overflow-hidden">
          <div
            className="w-full h-full cursor-pointer"
            ref={svgRef}
            dangerouslySetInnerHTML={{ __html: currentLevelData.svg }}
          />
        </div>

        <div className="w-full max-w-2xl px-4 py-6 bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl">
          <div className="flex items-center justify-center mb-4">
            <Palette className="text-purple-500 mr-2" size={24} />
            <h2 className="text-xl font-bold text-gray-800">Paleta de Cores Mágicas</h2>
          </div>
          <div className="flex justify-center flex-wrap gap-3">
            {currentLevelData?.areas.map(area => {
              const colorData = colors.find(c => c.id === area.correct);
              const isPainted = paintedAreas[area.id] !== undefined;
              return (
                <button
                  key={area.id}
                  onClick={() => setSelectedColor(area.correct)}
                  className={`relative w-14 h-14 rounded-full border-3 transition-all transform duration-200 shadow-lg hover:shadow-xl
                    ${selectedColor === area.correct ? 'border-gray-800 scale-110 shadow-2xl ring-4 ring-purple-300' : 'border-white'}
                    ${isPainted ? 'opacity-50 pointer-events-none' : 'hover:scale-105'}`}
                  style={{ backgroundColor: colorData?.color }}
                  title={colorData?.name}
                >
                  <span className={`absolute inset-0 flex items-center justify-center font-bold text-sm drop-shadow-lg
                    ${isPainted ? 'text-gray-600' : 'text-white'}`}>
                    {area.correct}
                  </span>
                  {isPainted && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Check className="text-green-600 bg-white rounded-full p-1" size={20} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">
              Progresso: {Object.keys(paintedAreas).length} / {currentLevelData?.areas.length} áreas coloridas
            </p>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${(Object.keys(paintedAreas).length / currentLevelData?.areas.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
      
      {showLevelCompletedModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-40 p-4">
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center transform animate-bounce">
            <div className="mb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="text-white" size={40} />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Parabéns!</h2>
              <p className="text-gray-600 text-lg">
                Você completou o <strong>{currentLevelData?.name}</strong>!
              </p>
            </div>
            
            <div className="flex gap-4 justify-center">
              <Button
                onClick={closeModal}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-6 rounded-full shadow-lg transform transition-all duration-200 hover:scale-105"
              >
                Continuar
              </Button>
              <Button
                onClick={handleBackToMenu}
                variant="outline"
                className="border-2 border-purple-500 text-purple-500 hover:bg-purple-50 font-bold py-3 px-6 rounded-full shadow-lg transform transition-all duration-200 hover:scale-105"
              >
                Menu Principal
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaintByNumbersGame;

