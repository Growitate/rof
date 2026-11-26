import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Sparkles, Gift, RotateCcw, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface ScratchCardProps {
  onReveal?: () => void;
}

export const ScratchCard: React.FC<ScratchCardProps> = ({ onReveal }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isScratched, setIsScratched] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);
  const [isDrawing, setIsDrawing] = useState(false);

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    
    // Set actual canvas size with device pixel ratio for sharp rendering
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    // Reset composite operation
    ctx.globalCompositeOperation = 'source-over';

    // Draw comic/metallic scratch coating
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#f59e0b');
    gradient.addColorStop(0.3, '#fbbf24');
    gradient.addColorStop(0.5, '#fef08a');
    gradient.addColorStop(0.7, '#f59e0b');
    gradient.addColorStop(1, '#d97706');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Add comic halftone/stripes pattern
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
    for (let x = 6; x < width; x += 14) {
      for (let y = 6; y < height; y += 14) {
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Inner dashed border
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.strokeRect(6, 6, width - 12, height - 12);
    ctx.setLineDash([]);

    // Draw scratch instructions text
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    ctx.fillStyle = '#000000';
    ctx.font = '900 13px Inter, sans-serif';
    ctx.fillText('⚡ SCRATCH & WIN ⚡', width / 2, height / 2 - 12);

    ctx.font = '800 10px Inter, sans-serif';
    ctx.fillStyle = '#1e293b';
    ctx.fillText('👉 Drag / Scratch here!', width / 2, height / 2 + 10);

    ctx.font = '700 8px Inter, sans-serif';
    ctx.fillStyle = '#78350f';
    ctx.fillText('REVEAL YOUR BONUS', width / 2, height / 2 + 24);

    setIsScratched(false);
    setScratchPercent(0);
  }, []);

  useEffect(() => {
    initCanvas();
    const handleResize = () => {
      initCanvas();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [initCanvas]);

  const scratch = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 18, 0, Math.PI * 2);
    ctx.fill();

    // Check scratch percentage occasionally
    if (Math.random() > 0.4) {
      calculateScratchedPercentage(ctx, rect.width, rect.height);
    }
  };

  const calculateScratchedPercentage = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const dpr = window.devicePixelRatio || 1;
    const sampleWidth = Math.floor(width * dpr);
    const sampleHeight = Math.floor(height * dpr);
    
    try {
      const imageData = ctx.getImageData(0, 0, sampleWidth, sampleHeight);
      const data = imageData.data;
      let transparentPixels = 0;
      const totalPixels = data.length / 4;

      // Sample every 16th pixel for performance
      for (let i = 3; i < data.length; i += 64) {
        if (data[i] < 128) {
          transparentPixels++;
        }
      }

      const percent = Math.min(100, Math.round((transparentPixels / (totalPixels / 16)) * 100));
      setScratchPercent(percent);

      if (percent > 45 && !isScratched) {
        setIsScratched(true);
        if (onReveal) onReveal();
      }
    } catch {
      // Ignore canvas read errors if any
    }
  };

  // Mouse Handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    scratch(e.clientX, e.clientY);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    scratch(e.clientX, e.clientY);
  };

  const handleMouseUp = () => setIsDrawing(false);
  const handleMouseLeave = () => setIsDrawing(false);

  // Touch Handlers
  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length > 0) {
      setIsDrawing(true);
      const touch = e.touches[0];
      scratch(touch.clientX, touch.clientY);
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      scratch(touch.clientX, touch.clientY);
    }
  };

  const handleTouchEnd = () => setIsDrawing(false);

  return (
    <div className="w-full flex flex-col items-center select-none">
      <div 
        ref={containerRef}
        className="relative w-full h-36 sm:h-44 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-950 to-black border-2 sm:border-3 border-black shadow-inner flex items-center justify-center p-2"
      >
        {/* Hidden Reward Underneath */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center bg-gradient-to-b from-[#0f172a] to-[#1e1b4b] text-white">
          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-yellow-400 text-black font-black text-[9px] uppercase tracking-wider mb-1 border border-black shadow-[1px_1px_0px_#000000]">
            <Gift className="w-3 h-3" />
            <span>SPECIAL REWARD UNLOCKED</span>
          </div>

          <span className="text-xs sm:text-sm font-black uppercase text-yellow-300 tracking-wide font-heading">
            FREE ATHLETE SHAKER
          </span>
          <span className="text-[10px] sm:text-xs font-bold text-gray-200 mt-0.5">
            + VIP COUPON: <strong className="text-white bg-blue-600 px-1.5 py-0.5 rounded border border-blue-400">SHAKER</strong>
          </span>

          <div className="flex items-center gap-1 mt-1.5 text-[9px] text-green-400 font-black">
            <CheckCircle2 className="w-3 h-3" />
            <span>Valid with every order!</span>
          </div>
        </div>

        {/* Scratchable Canvas Layer */}
        <canvas
          ref={canvasRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="absolute inset-0 w-full h-full cursor-pointer touch-none z-10"
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* Progress & Reset Controls */}
      <div className="flex items-center justify-between w-full pt-1.5 px-1 text-[10px] font-bold text-gray-700">
        <span className="flex items-center gap-1 text-black font-black">
          <Sparkles className="w-3 h-3 text-yellow-500" />
          {scratchPercent >= 45 ? '🎉 100% Unlocked!' : `Scratched: ${scratchPercent}%`}
        </span>
        <button
          type="button"
          onClick={initCanvas}
          className="flex items-center gap-1 text-[9px] font-black uppercase text-blue-700 hover:text-blue-900 bg-yellow-300 hover:bg-yellow-400 px-2 py-0.5 rounded-md border border-black shadow-[1px_1px_0px_#000000] cursor-pointer active:translate-y-0.5"
          title="Scratch again"
        >
          <RotateCcw className="w-2.5 h-2.5" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
};
