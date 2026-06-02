/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';

interface MonoCubeProps {
  isDarkMode?: boolean;
}

export default function MonoCube({ isDarkMode = false }: MonoCubeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Rotation angles
  const angleXRef = useRef<number>(0.5);
  const angleYRef = useRef<number>(0.6);
  const angleZRef = useRef<number>(0.2);

  // Drag interaction states
  const isDraggingRef = useRef<boolean>(false);
  const previousMousePositionRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const spinSpeedXRef = useRef<number>(0.005);
  const spinSpeedYRef = useRef<number>(0.004);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let animationFrameId: number;

    // Handle container resize dynamically
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        const dpr = window.devicePixelRatio || 1;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      }
    });

    resizeObserver.observe(container);

    // Initial sizing
    const dpr = window.devicePixelRatio || 1;
    const rect = container.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    // 3D vertices of a cube centered at (0, 0, 0)
    const vertices = [
      [-1, -1, -1], // 0
      [1, -1, -1],  // 1
      [1, 1, -1],   // 2
      [-1, 1, -1],  // 3
      [-1, -1, 1],  // 4
      [1, -1, 1],   // 5
      [1, 1, 1],    // 6
      [-1, 1, 1],   // 7
    ];

    // Face indices
    const faces = [
      { indices: [0, 1, 2, 3], label: "Back" },
      { indices: [4, 5, 6, 7], label: "Front" },
      { indices: [0, 1, 5, 4], label: "Bottom" },
      { indices: [2, 3, 7, 6], label: "Top" },
      { indices: [0, 3, 7, 4], label: "Left" },
      { indices: [1, 2, 6, 5], label: "Right" },
    ];

    const ctx = canvas.getContext('2d');

    const render = () => {
      if (!ctx || !canvas) return;

      const w = canvas.width;
      const h = canvas.height;
      const scale = Math.min(w, h) * 0.22; // Responsive scale factor

      // Clear layout
      ctx.clearRect(0, 0, w, h);

      // Auto rotation when not dragging
      if (!isDraggingRef.current) {
        angleXRef.current += spinSpeedXRef.current;
        angleYRef.current += spinSpeedYRef.current;
        angleZRef.current += 0.001;

        // Friction to return spin back to slowly rotating state
        spinSpeedXRef.current += (0.001 - spinSpeedXRef.current) * 0.05;
        spinSpeedYRef.current += (0.0012 - spinSpeedYRef.current) * 0.05;
      }

      const cosX = Math.cos(angleXRef.current);
      const sinX = Math.sin(angleXRef.current);
      const cosY = Math.cos(angleYRef.current);
      const sinY = Math.sin(angleYRef.current);
      const cosZ = Math.cos(angleZRef.current);
      const sinZ = Math.sin(angleZRef.current);

      // Rotate vectors in 3D
      const rotatedVertices = vertices.map(([x, y, z]) => {
        // Rotate Z
        let x1 = x * cosZ - y * sinZ;
        let y1 = x * sinZ + y * cosZ;
        let z1 = z;

        // Rotate Y
        let x2 = x1 * cosY + z1 * sinY;
        let y2 = y1;
        let z2 = -x1 * sinY + z1 * cosY;

        // Rotate X
        let x3 = x2;
        let y3 = y2 * cosX - z2 * sinX;
        let z3 = y2 * sinX + z2 * cosX;

        // Perspective / Orthographic projection setup with camera separation
        const cameraDistance = 3.5;
        const perspectiveFactor = 1 / (1 + z3 / cameraDistance);

        // Map to 2D centered on canvas
        const screenX = (w / 2) + x3 * scale * perspectiveFactor;
        const screenY = (h / 2) + y3 * scale * perspectiveFactor;

        return { x: screenX, y: screenY, z: z3 };
      });

      // Painter's algorithm: compute average Z per face and sort
      const sortedFaces = faces.map((face) => {
        const sumZ = face.indices.reduce((sum, idx) => sum + rotatedVertices[idx].z, 0);
        return {
          ...face,
          avgZ: sumZ / 4,
        };
      }).sort((a, b) => b.avgZ - a.avgZ); // Draw furthest first (highest avgZ)

      // Color scheme adjustments
      const strokeColor = isDarkMode ? 'rgba(245, 245, 245, 0.45)' : 'rgba(26, 26, 26, 0.45)';
      const accentStrokeColor = isDarkMode ? 'rgba(245, 245, 245, 1)' : 'rgba(0, 0, 0, 1)';
      const faceFillColorBase = isDarkMode ? 'rgba(26, 26, 26, 0.65)' : 'rgba(255, 255, 255, 0.65)';
      const shadowColor = isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.02)';

      // Draw faces with shading based on depth and normal
      sortedFaces.forEach((face) => {
        ctx.beginPath();
        const p0 = rotatedVertices[face.indices[0]];
        ctx.moveTo(p0.x, p0.y);

        for (let i = 1; i < 4; i++) {
          const pt = rotatedVertices[face.indices[i]];
          ctx.lineTo(pt.x, pt.y);
        }
        ctx.closePath();

        // Facets shading depending on angle
        // We simulate a light source coming from top-right-front (1, -1, -1)
        const v1x = p0.x - rotatedVertices[face.indices[1]].x;
        const v1y = p0.y - rotatedVertices[face.indices[1]].y;
        const v2x = p0.x - rotatedVertices[face.indices[3]].x;
        const v2y = p0.y - rotatedVertices[face.indices[3]].y;
        // 2D cross product to find orientation (facing camera or not)
        const cross = v1x * v2y - v1y * v2x;

        if (cross > 0) {
          // Dynamic lighting shadow overlay based on average depth
          const depthShading = Math.max(0, Math.min(1, (face.avgZ + 1.5) / 3)); // Norm 0-1
          ctx.fillStyle = faceFillColorBase;
          ctx.fill();

          ctx.fillStyle = isDarkMode 
            ? `rgba(245, 245, 245, ${0.1 * depthShading})` 
            : `rgba(0, 0, 0, ${0.1 * (1 - depthShading)})`;
          ctx.fill();
        } else {
          // Back-faces slightly faded
          ctx.fillStyle = isDarkMode ? 'rgba(10, 10, 10, 0.25)' : 'rgba(240, 240, 240, 0.25)';
          ctx.fill();
        }

        // Draw structural face border
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Draw structural highlight vertices
      rotatedVertices.forEach((pt) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = accentStrokeColor;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Mouse events
    const handleMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      previousMousePositionRef.current = {
        x: e.clientX,
        y: e.clientY,
      };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;

      const deltaX = e.clientX - previousMousePositionRef.current.x;
      const deltaY = e.clientY - previousMousePositionRef.current.y;

      // Update rotational momentum
      spinSpeedYRef.current = deltaX * 0.003;
      spinSpeedXRef.current = -deltaY * 0.003;

      angleYRef.current += spinSpeedYRef.current;
      angleXRef.current += spinSpeedXRef.current;

      previousMousePositionRef.current = {
        x: e.clientX,
        y: e.clientY,
      };
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    // Touch events for mobile compatibility
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDraggingRef.current = true;
        previousMousePositionRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        };
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDraggingRef.current || e.touches.length !== 1) return;

      // Prevent window scroll while dragging cube
      if (e.cancelable) {
        e.preventDefault();
      }

      const deltaX = e.touches[0].clientX - previousMousePositionRef.current.x;
      const deltaY = e.touches[0].clientY - previousMousePositionRef.current.y;

      spinSpeedYRef.current = deltaX * 0.003;
      spinSpeedXRef.current = -deltaY * 0.003;

      angleYRef.current += spinSpeedYRef.current;
      angleXRef.current += spinSpeedXRef.current;

      previousMousePositionRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
    };

    const handleTouchEnd = () => {
      isDraggingRef.current = false;
    };

    // Register listeners
    container.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    container.addEventListener('touchstart', handleTouchStart, { passive: false });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);

      container.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);

      container.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isDarkMode]);

  return (
    <div
      ref={containerRef}
      className="w-full h-[350px] sm:h-[450px] relative cursor-grab active:cursor-grabbing select-none flex items-center justify-center overflow-hidden"
      id="mono-cube-container"
    >
      <canvas ref={canvasRef} className="block pointer-events-none" id="mono-3d-cube" />
      <div className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-widest text-[#B0B0B0] dark:text-[#555555]">
        3D Engine : drag to rotate
      </div>
    </div>
  );
}
