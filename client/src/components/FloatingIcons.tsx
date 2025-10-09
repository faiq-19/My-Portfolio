import { useEffect, useState } from 'react';
import { Cpu, Zap, Terminal, Box, Layers } from 'lucide-react';

const icons = [Cpu, Zap, Terminal, Box, Layers];

interface FloatingIcon {
  id: number;
  Icon: typeof Cpu;
  x: number;
  y: number;
  duration: number;
  delay: number;
}

export default function FloatingIcons() {
  const [floatingIcons, setFloatingIcons] = useState<FloatingIcon[]>([]);

  useEffect(() => {
    const newIcons = icons.map((Icon, index) => ({
      id: index,
      Icon,
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
      duration: Math.random() * 10 + 15,
      delay: Math.random() * 5
    }));
    setFloatingIcons(newIcons);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {floatingIcons.map((icon) => (
        <div
          key={icon.id}
          className="absolute opacity-5 animate-float"
          style={{
            left: `${icon.x}%`,
            top: `${icon.y}%`,
            animationDuration: `${icon.duration}s`,
            animationDelay: `${icon.delay}s`
          }}
        >
          <icon.Icon className="h-16 w-16 text-primary" />
        </div>
      ))}
    </div>
  );
}
