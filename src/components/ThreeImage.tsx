"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

// Cover-fit image with a mouse ripple and a scroll-driven wave. Colours are left untouched.
const fragment = /* glsl */ `
  precision highp float;
  uniform sampler2D uTex;
  uniform vec2 uRes;
  uniform vec2 uImg;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform float uTime;
  uniform float uVel;
  varying vec2 vUv;

  vec2 cover(vec2 uv) {
    float rs = uRes.x / uRes.y, ri = uImg.x / uImg.y;
    vec2 s = rs < ri ? vec2(rs / ri, 1.0) : vec2(1.0, ri / rs);
    return (uv - 0.5) * s + 0.5;
  }

  void main() {
    vec2 uv = vUv;
    vec2 aspect = vec2(uRes.x / uRes.y, 1.0);
    float d = distance(uv * aspect, uMouse * aspect);
    float ripple = sin(d * 28.0 - uTime * 4.0) * exp(-d * 6.0) * 0.018 * uHover;
    vec2 dir = normalize(uv - uMouse + 1e-5);
    uv += dir * ripple;
    uv.y += sin(uv.x * 3.1416) * uVel * 0.06;
    uv = (uv - 0.5) * (1.0 - 0.03 * uHover) + 0.5;
    // True colours: no split, no tint, no grading.
    gl_FragColor = vec4(texture2D(uTex, cover(uv)).rgb, 1.0);
  }
`;

export default function ThreeImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current!;
    let renderer: THREE.WebGLRenderer | null = null;
    let raf = 0;
    let cleanupScene: (() => void) | null = null;

    const start = () => {
      if (renderer) return;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "low-power" });
      } catch {
        return; // no WebGL: the <img> fallback stays visible
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      const canvas = renderer.domElement;
      canvas.className = "absolute inset-0 w-full h-full";
      canvas.setAttribute("aria-hidden", "true");
      el.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const uniforms = {
        uTex: { value: null as THREE.Texture | null },
        uRes: { value: new THREE.Vector2(1, 1) },
        uImg: { value: new THREE.Vector2(16, 9) },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uHover: { value: 0 },
        uTime: { value: 0 },
        uVel: { value: 0 },
      };
      const mat = new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms });
      const geo = new THREE.PlaneGeometry(2, 2);
      scene.add(new THREE.Mesh(geo, mat));

      const tex = new THREE.TextureLoader().load(src, (t) => {
        uniforms.uImg.value.set(t.image.width, t.image.height);
        el.dataset.ready = "1";
      });
      // Pass the image bytes through untouched (no linear/sRGB conversion that shifts colours).
      tex.colorSpace = THREE.NoColorSpace;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.generateMipmaps = true;
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      uniforms.uTex.value = tex;

      const resize = () => {
        // Layout size, not the transformed size, so a scaled card keeps full resolution.
        const width = el.clientWidth, height = el.clientHeight;
        renderer!.setSize(width, height, false);
        uniforms.uRes.value.set(width, height);
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      let hoverTarget = 0;
      const mouse = new THREE.Vector2(0.5, 0.5);
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        mouse.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height);
        hoverTarget = 1;
      };
      const onLeave = () => (hoverTarget = 0);
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);

      let lastY = window.scrollY;
      const clock = new THREE.Clock();
      const loop = () => {
        const y = window.scrollY;
        const vel = THREE.MathUtils.clamp((y - lastY) / 60, -1, 1);
        lastY = y;
        uniforms.uVel.value += (vel - uniforms.uVel.value) * 0.1;
        if (Math.abs(uniforms.uVel.value) < 0.002) uniforms.uVel.value = 0;
        uniforms.uHover.value += (hoverTarget - uniforms.uHover.value) * 0.08;
        uniforms.uMouse.value.lerp(mouse, 0.12);
        uniforms.uTime.value = clock.getElapsedTime();
        renderer!.render(scene, camera);
        raf = requestAnimationFrame(loop);
      };
      loop();

      cleanupScene = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
        tex.dispose();
        geo.dispose();
        mat.dispose();
        renderer!.dispose();
        renderer!.forceContextLoss();
        canvas.remove();
        delete el.dataset.ready;
        renderer = null;
      };
    };

    const stop = () => {
      cleanupScene?.();
      cleanupScene = null;
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Only keep a WebGL context while the image is near the viewport.
    // On touch screens there is no pointer to ripple: the plain image is lighter and looks the same.
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { rootMargin: "200px" });
    io.observe(el);
    return () => {
      io.disconnect();
      stop();
    };
  }, [src]);

  return (
    <div ref={box} className={`group relative overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-data-[ready]:opacity-0" />
    </div>
  );
}
