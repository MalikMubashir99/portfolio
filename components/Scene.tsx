"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const VERT = /* glsl */ `
uniform float uTime; varying vec3 vN; varying vec3 vV;
void main(){
  vec3 p = position;
  float d = sin(p.x*2.1+uTime)*.12 + sin(p.y*3.2+uTime*1.3)*.1 + sin(p.z*2.6+uTime*.8)*.1;
  p += normal * d;
  vN = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(p,1.0);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;
const FRAG = /* glsl */ `
uniform vec3 uA; uniform vec3 uB; varying vec3 vN; varying vec3 vV;
void main(){
  float f = pow(1.0 - max(dot(normalize(vN), normalize(vV)), 0.0), 2.4);
  float band = .5 + .5*sin(vN.y*6.0 + f*4.0);
  vec3 col = mix(uA*.22, uA, band*.55) + uB*f*1.15;
  gl_FragColor = vec4(col, .96);
}`;

export default function Scene() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const small = window.innerWidth < 820;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !small });
    } catch {
      return; // no WebGL: page still works with the CSS background
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 6;

    const colA = new THREE.Color("#3B5BFF");
    const colB = new THREE.Color("#7DF9FF");
    const uniforms = { uTime: { value: 0 }, uA: { value: colA }, uB: { value: colB } };

    const group = new THREE.Group();
    scene.add(group);

    const coreGeo = new THREE.IcosahedronGeometry(1.5, small ? 20 : 48);
    const coreMat = new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG, transparent: true });
    const core = new THREE.Mesh(coreGeo, coreMat);

    const wireGeo = new THREE.IcosahedronGeometry(1.95, 3);
    const wireMat = new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.16, color: colB });
    const wire = new THREE.Mesh(wireGeo, wireMat);

    const ringGeo = new THREE.TorusGeometry(2.7, 0.008, 8, 200);
    const ringMat = new THREE.MeshBasicMaterial({ color: colB, transparent: true, opacity: 0.55 });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    const ring2 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = 1.2;
    ring2.rotation.set(0.4, 0.6, 0);
    ring2.scale.setScalar(1.18);
    group.add(core, wire, ring1, ring2);

    const count = small ? 900 : 2600;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 10;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph) - 2], i * 3);
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const ptsMat = new THREE.PointsMaterial({
      size: 0.035, color: colB, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const stars = new THREE.Points(ptsGeo, ptsMat);
    scene.add(stars);

    // Mouse + scroll state
    const mouse = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove);
    let scrollRot = 0;

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    // Each section carries its own colour theme (data-a / data-b / data-bg).
    const secs = gsap.utils.toArray<HTMLElement>("[data-theme]");
    const xs = [2.4, -2.7, 2.7, -2.7, 2.7, -2.7, 2.7, 0];
    const scales = [1, 1.08, 0.95, 1.12, 1, 1.1, 0.9, 0.8];
    const root = document.documentElement;
    const triggers: ScrollTrigger[] = [];

    const apply = (el: HTMLElement, i: number, dur = 1.6) => {
      const { a = "#3B5BFF", b = "#7DF9FF", bg = "#070B1A" } = el.dataset;
      const k = window.innerWidth < 820 ? 0 : 1;
      const ca = new THREE.Color(a), cb = new THREE.Color(b);
      gsap.to(colA, { r: ca.r, g: ca.g, b: ca.b, duration: dur, ease: "power2.inOut", overwrite: true });
      gsap.to(colB, { r: cb.r, g: cb.g, b: cb.b, duration: dur, ease: "power2.inOut", overwrite: true });
      gsap.to(document.body, { backgroundColor: bg, duration: dur, ease: "power2.inOut", overwrite: true });
      gsap.to(root, { "--accent": a, "--accent2": b, duration: dur, ease: "power2.inOut" });
      gsap.to(group.position, { x: xs[i % xs.length] * k, duration: dur, ease: "power3.inOut", overwrite: true });
      gsap.to(group.scale, { x: scales[i % scales.length], y: scales[i % scales.length], z: scales[i % scales.length], duration: dur, ease: "power3.inOut", overwrite: true });
    };
    if (secs[0]) apply(secs[0], 0, 0);
    secs.forEach((el, i) =>
      triggers.push(
        ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (s) => s.isActive && apply(el, i) })
      )
    );
    triggers.push(
      ScrollTrigger.create({
        trigger: document.body, start: 0, end: "max",
        onUpdate: (s) => { scrollRot = s.progress * Math.PI * 2; },
      })
    );

    const clock = new THREE.Clock();
    const render = () => {
      const t = clock.getElapsedTime();
      uniforms.uTime.value = reduce ? 0 : t;
      if (!reduce) {
        core.rotation.y += 0.0025;
        wire.rotation.y -= 0.0018;
        wire.rotation.x += 0.0009;
        ring1.rotation.z += 0.003;
        ring2.rotation.y += 0.002;
        stars.rotation.y = t * 0.02 + scrollRot * 0.35;
        group.rotation.y += (scrollRot + mouse.x * 0.45 - group.rotation.y) * 0.05;
        group.rotation.x += (mouse.y * 0.28 - group.rotation.x) * 0.05;
      }
      wireMat.color.copy(colB);
      ringMat.color.copy(colB);
      ptsMat.color.copy(colB);
      renderer.render(scene, camera);
    };
    gsap.ticker.add(render);

    return () => {
      gsap.ticker.remove(render);
      triggers.forEach((t) => t.kill());
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      [coreGeo, wireGeo, ringGeo, ptsGeo].forEach((g) => g.dispose());
      [coreMat, wireMat, ringMat, ptsMat].forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  return <canvas ref={ref} className="scene" aria-hidden="true" />;
}
