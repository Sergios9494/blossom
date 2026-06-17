import React, { useState, useEffect } from 'react';
import { Flower2, Heart, Leaf, Sun, Sprout } from 'lucide-react';

interface Option {
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
}

const options: Option[] = [
  {
    title: "Signature Bouquets",
    description: "Hand-tied seasonal arrangements",
    image: "/selector-roses.jpg",
    icon: <Flower2 size={24} className="text-white" />,
  },
  {
    title: "Wedding Florals",
    description: "Elegant centerpieces & bridal designs",
    image: "/selector-wedding.jpg",
    icon: <Heart size={24} className="text-white" />,
  },
  {
    title: "Indoor Botanicals",
    description: "Lush blooms to brighten your home",
    image: "/selector-indoor.jpg",
    icon: <Leaf size={24} className="text-white" />,
  },
  {
    title: "Sunflower Bunches",
    description: "Bright, cheerful summer stems",
    image: "/selector-sunflower.jpg",
    icon: <Sun size={24} className="text-white" />,
  },
  {
    title: "Lavender Bunches",
    description: "Fragrant stems, hand-gathered",
    image: "/selector-lavender.jpg",
    icon: <Sprout size={24} className="text-white" />,
  },
];

const InteractiveSelector: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [animatedOptions, setAnimatedOptions] = useState<number[]>([]);

  const handleOptionClick = (index: number) => {
    if (index !== activeIndex) setActiveIndex(index);
  };

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    options.forEach((_, i) => {
      timers.push(setTimeout(() => setAnimatedOptions(prev => [...prev, i]), 180 * i));
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="relative flex flex-col items-center bg-rose-50 text-stone-900 pt-4 pb-28 px-6 overflow-hidden">
      {/* Header */}
      <div className="w-full max-w-2xl mb-12 text-center">
        <p className="text-xs font-body font-medium tracking-[0.2em] uppercase text-rose-500 mb-3">
          Our collection
        </p>
        <h2
          className="font-heading italic text-stone-900 leading-none"
          style={{ fontSize: 'clamp(28px, 4vw, 48px)', letterSpacing: '-0.02em' }}
        >
          Bloom with elegance
        </h2>
      </div>

      {/* Options strip */}
      <div
        className="flex w-full items-stretch overflow-hidden relative"
        style={{ maxWidth: '900px', minWidth: '300px', height: '400px' }}
      >
        {options.map((option, index) => (
          <div
            key={index}
            className="option relative flex flex-col justify-end overflow-hidden transition-all duration-700 ease-in-out"
            style={{
              backgroundImage: `url('${option.image}')`,
              backgroundSize: activeIndex === index ? 'auto 100%' : 'auto 120%',
              backgroundPosition: 'center',
              backfaceVisibility: 'hidden',
              opacity: animatedOptions.includes(index) ? 1 : 0,
              transform: animatedOptions.includes(index) ? 'translateX(0)' : 'translateX(-60px)',
              minWidth: '60px',
              margin: 0,
              borderRadius: 0,
              borderWidth: '2px',
              borderStyle: 'solid',
              borderColor: activeIndex === index ? '#fff' : '#292929',
              cursor: 'pointer',
              backgroundColor: '#18181b',
              boxShadow: activeIndex === index
                ? '0 20px 60px rgba(0,0,0,0.50)'
                : '0 10px 30px rgba(0,0,0,0.30)',
              flex: activeIndex === index ? '7 1 0%' : '1 1 0%',
              zIndex: activeIndex === index ? 10 : 1,
              willChange: 'flex, box-shadow, background-size',
            }}
            onClick={() => handleOptionClick(index)}
          >
            {/* Shadow inset */}
            <div
              className="absolute left-0 right-0 pointer-events-none transition-all duration-700 ease-in-out"
              style={{
                bottom: activeIndex === index ? '0' : '-40px',
                height: '120px',
                boxShadow: activeIndex === index
                  ? 'inset 0 -120px 120px -120px #000, inset 0 -120px 120px -80px #000'
                  : 'inset 0 -120px 0px -120px #000, inset 0 -120px 0px -80px #000',
              }}
            />

            {/* Label */}
            <div className="absolute left-0 right-0 bottom-5 flex items-center justify-start h-12 z-10 pointer-events-none px-4 gap-3">
              <div
                className="flex items-center justify-center rounded-full flex-shrink-0"
                style={{
                  minWidth: '44px', maxWidth: '44px', height: '44px',
                  background: 'rgba(32,32,32,0.85)',
                  backdropFilter: 'blur(10px)',
                  border: '2px solid #444',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.18)',
                }}
              >
                {option.icon}
              </div>
              <div className="text-white whitespace-nowrap overflow-hidden">
                <div
                  className="font-bold text-lg transition-all duration-700 ease-in-out"
                  style={{
                    opacity: activeIndex === index ? 1 : 0,
                    transform: activeIndex === index ? 'translateX(0)' : 'translateX(25px)',
                  }}
                >
                  {option.title}
                </div>
                <div
                  className="text-sm text-gray-300 transition-all duration-700 ease-in-out"
                  style={{
                    opacity: activeIndex === index ? 1 : 0,
                    transform: activeIndex === index ? 'translateX(0)' : 'translateX(25px)',
                  }}
                >
                  {option.description}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InteractiveSelector;
