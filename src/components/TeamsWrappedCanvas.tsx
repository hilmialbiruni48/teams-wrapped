'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type KineticMode = 'landing' | 'cover' | 'minutes' | 'summary';

interface TeamsWrappedCanvasProps {
  mode: KineticMode;
  className?: string;
  interactive?: boolean;
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// Crisp, graphic op-art & Teams-toned kinetic fragment shaders (zero muddy neon blur)
const FRAGMENT_SHADERS: Record<KineticMode, string> = {
  landing: `
    precision highp float;
    uniform float u_time;
    uniform vec2 u_res;
    uniform vec2 u_mouse;
    varying vec2 vUv;

    void main() {
      vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
      vec2 p = (vUv - 0.5) * aspect;
      vec2 m = (u_mouse - 0.5) * 0.14;

      float t = u_time * 0.28;
      vec2 q = p + m;

      // Flowing editorial topographic ribbons in Microsoft Teams mist & iris
      float wave = sin(q.x * 4.2 + t + cos(q.y * 2.8 - t * 0.7) * 0.85)
                 + cos(q.y * 3.6 - t * 0.6 + sin(q.x * 2.4 + t * 0.5) * 0.7);

      // Base warm editorial paper + soft Teams lavender band
      vec3 paper = vec3(0.961, 0.961, 0.949);      // #F5F5F2
      vec3 teamsMist = vec3(0.910, 0.918, 0.984);  // #E8EAF9
      vec3 teamsIris = vec3(0.357, 0.373, 0.780);  // #5B5FC7
      vec3 hakaTeal = vec3(0.0, 0.498, 0.420);     // #007F6B

      float band = smoothstep(-0.35, 0.55, wave * 0.5);
      vec3 col = mix(paper, teamsMist, band * 0.78);

      // Crisp architectural hairline contour lines
      float contourField = fract(wave * 2.4 + 0.5);
      float lineDist = min(contourField, 1.0 - contourField);
      float contour = 1.0 - smoothstep(0.012, 0.032, lineDist);

      // Subtle gradient between Teams Iris and HAKA Teal along diagonal
      float tintMix = smoothstep(-0.6, 0.6, p.x - p.y * 0.5);
      vec3 lineColor = mix(teamsIris, hakaTeal, tintMix * 0.42);
      col = mix(col, lineColor, contour * 0.13);

      // Corner subtle op-art concentric ring arc (top-right)
      float dCorner = length(q - vec2(aspect.x * 0.46, 0.46));
      float ring = smoothstep(0.025, 0.0, abs(fract(dCorner * 7.5 - t * 0.15) - 0.5) - 0.04);
      float ringMask = smoothstep(0.68, 0.18, dCorner);
      col = mix(col, teamsIris, ring * ringMask * 0.08);

      gl_FragColor = vec4(col, 1.0);
    }
  `,

  cover: `
    precision highp float;
    uniform float u_time;
    uniform vec2 u_res;
    uniform vec2 u_mouse;
    varying vec2 vUv;

    void main() {
      vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
      vec2 p = (vUv - vec2(0.5, 0.49)) * aspect;
      vec2 m = (u_mouse - 0.5) * 0.05;
      p += m;

      float t = u_time * 0.32;
      float r = length(p);
      float a = atan(p.y, p.x);

      // Organic subtle radial twist like Spotify Wrapped 2025 op-art checkerboard
      float twist = a + sin(r * 6.0 - t * 1.1) * 0.14 + t * 0.18;
      float sectors = 12.0;
      float rings = 11.0;

      float radialVal = r * rings - t * 0.35;
      float angularVal = (twist / 3.14159265) * sectors;

      float fR = fract(radialVal);
      float fA = fract(angularVal);

      // Smooth anti-aliased checkerboard transitions
      float aa = 0.025;
      float sR = smoothstep(0.5 - aa, 0.5 + aa, fR);
      float sA = smoothstep(0.5 - aa, 0.5 + aa, fA);
      float check = abs(sR - sA);

      // Teams Obsidian & Crisp Editorial Paper with subtle Teams Iris outer tint
      vec3 paper = vec3(0.961, 0.961, 0.949);     // #F5F5F2
      vec3 obsidian = vec3(0.094, 0.098, 0.165);  // #18192A (Teams deep dark)
      vec3 teamsIris = vec3(0.357, 0.373, 0.780); // #5B5FC7

      vec3 darkTile = mix(obsidian, teamsIris * 0.42, smoothstep(0.18, 0.65, r) * 0.55);
      vec3 col = mix(paper, darkTile, check);

      gl_FragColor = vec4(col, 1.0);
    }
  `,

  minutes: `
    precision highp float;
    uniform float u_time;
    uniform vec2 u_res;
    uniform vec2 u_mouse;
    varying vec2 vUv;

    void main() {
      vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
      vec2 p = (vUv - 0.5) * aspect;
      vec2 m = (u_mouse - 0.5) * 0.06;
      float t = u_time * 0.35;

      // Deep Microsoft Teams Obsidian base
      vec3 bg = vec3(0.086, 0.090, 0.141);         // #161724
      vec3 teamsIris = vec3(0.357, 0.373, 0.780);  // #5B5FC7
      vec3 periwinkle = vec3(0.584, 0.600, 0.973); // #9599F8
      vec3 col = bg;

      // Crisp sweeping orbital contour lines (Spotify Wrapped Card #2 style)
      for (int i = 0; i < 4; i++) {
        float fi = float(i);
        float yWave = sin(p.x * (2.6 + fi * 0.45) + t * (0.7 + fi * 0.15) + fi * 1.3 + m.x * 3.0) * (0.16 + fi * 0.03)
                    + (fi - 1.5) * 0.24;
        float dist = abs(p.y - yWave);
        float line = smoothstep(0.0045, 0.001, dist);
        vec3 strokeCol = mix(vec3(1.0), periwinkle, fi / 3.0);
        col = mix(col, strokeCol, line * (0.28 + 0.08 * fi));
      }

      // Subtle diagonal Teams Iris tone shift
      float sweep = smoothstep(-0.7, 0.8, p.x * 0.6 + p.y);
      col += teamsIris * sweep * 0.08;

      gl_FragColor = vec4(col, 1.0);
    }
  `,

  summary: `
    precision highp float;
    uniform float u_time;
    uniform vec2 u_res;
    uniform vec2 u_mouse;
    varying vec2 vUv;

    void main() {
      vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
      vec2 p = (vUv - 0.5) * aspect;
      vec2 m = (u_mouse - 0.5) * 0.06;
      float t = u_time * 0.3;

      // Bold Microsoft Teams Indigo + Iris kinetic op-art stripe backdrop for the Summary Card
      vec3 teamsDeep = vec3(0.200, 0.216, 0.510);   // #333782
      vec3 teamsIris = vec3(0.357, 0.373, 0.780);   // #5B5FC7
      vec3 hakaTeal = vec3(0.0, 0.498, 0.420);      // #007F6B
      vec3 lime = vec3(0.357, 0.831, 0.0);          // #5BD400

      float field = sin((p.x + m.x) * 4.5 + t + sin((p.y + m.y) * 3.2 - t * 0.6))
                  + cos((p.y - m.y) * 4.0 - t * 0.8);

      float stripe = smoothstep(-0.08, 0.08, sin(field * 3.2));
      vec3 baseA = mix(teamsDeep, teamsIris, smoothstep(-0.5, 0.5, p.y));
      vec3 baseB = mix(teamsIris, hakaTeal, smoothstep(-0.6, 0.6, p.x));
      vec3 col = mix(baseA, baseB, stripe * 0.72);

      // Subtle energetic Wrapped lime accent contour
      float accentLine = 1.0 - smoothstep(0.015, 0.04, abs(fract(field * 1.4) - 0.5));
      col = mix(col, lime, accentLine * 0.18);

      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

export const TeamsWrappedCanvas: React.FC<TeamsWrappedCanvasProps> = ({
  mode,
  className = '',
  interactive = true,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      u_time: { value: 0 },
      u_res: { value: new THREE.Vector2(container.clientWidth || 1, container.clientHeight || 1) },
      u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADERS[mode],
      uniforms,
      depthWrite: false,
      depthTest: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const resize = () => {
      if (!renderer || !container) return;
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      renderer.setSize(width, height, false);
      uniforms.u_res.value.set(width, height);
    };
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const targetMouse = new THREE.Vector2(0.5, 0.5);
    const handlePointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      const ny = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / rect.height));
      targetMouse.set(nx, ny);
    };

    if (interactive) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    let rafId = 0;
    const startTime = performance.now();

    const renderFrame = (now: number) => {
      if (!renderer) return;
      uniforms.u_time.value = (now - startTime) * 0.001;
      uniforms.u_mouse.value.lerp(targetMouse, 0.06);
      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      if (interactive) {
        window.removeEventListener('pointermove', handlePointerMove);
      }
      geometry.dispose();
      material.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mode, interactive]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    />
  );
};
