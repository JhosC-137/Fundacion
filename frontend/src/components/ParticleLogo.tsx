"use client";

import { useEffect, useRef } from "react";

// Variable global que sobrevive navegaciones en Next.js pero se reinicia al recargar con F5
let globalHasPlayedIntro = false;

export default function ParticleLogo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (globalHasPlayedIntro) return;

    const audio = new Audio("/assets/intro-sound.mp3");
    audio.volume = 0.5;
    audio.play().catch(err => {
      console.log("El navegador bloqueó el autoplay del sonido.", err);
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const perspective = 800;

    // Typed arrays para rendimiento
    let targetX: Float32Array;
    let targetY: Float32Array;
    let spawnX: Float32Array;
    let spawnY: Float32Array;
    let spawnZ: Float32Array;
    let sizes: Float32Array;
    let colorStrings: string[];
    let particleCount = 0;
    let ready = false;

    let logoW = 0;
    let logoH = 0;

    const img = new window.Image();
    img.src = "/assets/logo2.png";
    img.onload = () => {
      const offCanvas = document.createElement("canvas");
      const offCtx = offCanvas.getContext("2d", { willReadFrequently: true });

      // Escalar a tamaño manejable para sampleo
      const sampleWidth = Math.min(img.width, 600);
      const sampleScale = sampleWidth / img.width;
      const sampleHeight = Math.floor(img.height * sampleScale);

      offCanvas.width = sampleWidth;
      offCanvas.height = sampleHeight;
      if (!offCtx) return;

      offCtx.drawImage(img, 0, 0, sampleWidth, sampleHeight);
      const imgData = offCtx.getImageData(0, 0, sampleWidth, sampleHeight).data;

      // Recortar solo la parte del logo circular (sin el texto de abajo)
      // El texto ocupa aprox el 15% inferior
      const cutoffY = Math.floor(sampleHeight * 0.82);

      const step = 2; // Restaurado a 2 para máxima resolución y detalle
      const tempTargets: { x: number; y: number; r: number; g: number; b: number }[] = [];

      for (let y = 0; y < cutoffY; y += step) {
        for (let x = 0; x < sampleWidth; x += step) {
          const idx = (y * sampleWidth + x) * 4;
          const r = imgData[idx];
          const g = imgData[idx + 1];
          const b = imgData[idx + 2];
          const a = imgData[idx + 3];

          // 1. Ignorar píxeles transparentes
          if (a < 100) continue;

          // 2. Filtrar "falsa transparencia" (cuadrículas blancas y plomas) y marcos claros
          // Comprobamos si el color es gris/blanco y claro
          const isGrayscale = Math.abs(r - g) < 25 && Math.abs(g - b) < 25 && Math.abs(r - b) < 25;
          const isLight = r > 160 && g > 160 && b > 160;
          if (isGrayscale && isLight) continue;

          // 3. Filtrar bordes exactos oscuros o muy rectos si es que hay un "marco" pegado a los límites
          // Omitimos un pequeño margen de 5% de los bordes para evitar los marcos de la imagen
          const marginX = sampleWidth * 0.05;
          const marginY = sampleHeight * 0.05;
          if (x < marginX || x > sampleWidth - marginX || y < marginY || y > sampleHeight - marginY) continue;

          tempTargets.push({
            x: x - sampleWidth / 2,
            y: y - cutoffY / 2,
            r, g, b,
          });
        }
      }

      particleCount = tempTargets.length;
      logoW = sampleWidth;
      logoH = cutoffY;

      // Inicializar typed arrays
      targetX = new Float32Array(particleCount);
      targetY = new Float32Array(particleCount);
      spawnX = new Float32Array(particleCount);
      spawnY = new Float32Array(particleCount);
      spawnZ = new Float32Array(particleCount);
      sizes = new Float32Array(particleCount);
      colorStrings = new Array(particleCount);

      for (let i = 0; i < particleCount; i++) {
        const t = tempTargets[i];
        targetX[i] = t.x;
        targetY[i] = t.y;
        colorStrings[i] = `rgb(${t.r},${t.g},${t.b})`;
        sizes[i] = Math.random() * 0.8 + 1.0; // Tamaño original fino para un aspecto de alta resolución

        // Spawn desde posiciones distantes
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.max(window.innerWidth, window.innerHeight) * 0.9;
        spawnX[i] = Math.cos(angle) * radius;
        spawnY[i] = Math.sin(angle) * radius;
        spawnZ[i] = (Math.random() - 0.5) * 400;
      }

      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }

      ready = true;
    };

    let introProgress = globalHasPlayedIntro ? 1 : 0;
    if (!globalHasPlayedIntro) {
      globalHasPlayedIntro = true;
    }

    const animate = (time: number) => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (ready && particleCount > 0) {
        // Armado rápido
        introProgress += (1 - introProgress) * 0.065;

        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;

        // Logo grande en pantalla
        const displayWidth = Math.min(window.innerWidth * 0.85, 900);
        const displayScale = displayWidth / logoW;

        // Rotación lenta en eje Y
        const rotationY = time * 0.0004;
        const cosR = Math.cos(rotationY);
        const sinR = Math.sin(rotationY);

        for (let i = 0; i < particleCount; i++) {
          const tx = targetX[i] * displayScale;
          const ty = targetY[i] * displayScale;

          // Rotación 3D en eje Y
          const rotatedX = tx * cosR;
          const rotatedZ = tx * sinR;

          // Interpolar desde spawn a posición final
          const currentX = spawnX[i] + (rotatedX - spawnX[i]) * introProgress;
          const currentY = spawnY[i] + (ty - spawnY[i]) * introProgress;
          const currentZ = spawnZ[i] + (rotatedZ - spawnZ[i]) * introProgress;

          // Proyección perspectiva
          const zOffset = perspective + currentZ + 200;
          if (zOffset <= 0) continue;
          const scale = perspective / zOffset;
          const screenX = centerX + currentX * scale;
          const screenY = centerY + currentY * scale;
          const size = sizes[i] * displayScale * scale;

          // Culling
          if (
            screenX < -20 || screenX > canvas.width + 20 ||
            screenY < -20 || screenY > canvas.height + 20
          ) continue;

          // Para lograr un efecto "liso" al finalizar, hacemos que la opacidad suba al 100% 
          // y las partículas crezcan un poco para fusionarse perfectamente sin huecos.
          const depthAlpha = Math.min(1, Math.max(0.4, scale * 1.1));
          const fusionFactor = Math.pow(introProgress, 3); // Se activa fuertemente solo al final
          ctx.globalAlpha = depthAlpha + (1 - depthAlpha) * fusionFactor;
          
          ctx.fillStyle = colorStrings[i];
          
          // Aumentamos el tamaño hasta un 40% al final para tapar cualquier grieta sub-píxel
          const finalSize = size * (1 + fusionFactor * 0.4); 
          ctx.fillRect(screenX - finalSize, screenY - finalSize, finalSize * 2, finalSize * 2);
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate(0);

    const handleResize = () => {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none w-full h-full"
    />
  );
}
