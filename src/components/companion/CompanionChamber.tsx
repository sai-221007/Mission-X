import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { CompanionSkin, CompanionMood } from '../../types';
import { sound } from '../../services/audio';
import { Zap, Shield, Sparkles, RefreshCw, Eye, BatteryCharging } from 'lucide-react';

interface CompanionChamberProps {
  skin: CompanionSkin;
  mood: CompanionMood;
  energy: number;
  level: number;
  onSkinChange?: (skin: CompanionSkin) => void;
  onFeed?: () => void;
  onScan?: () => void;
  onEmote?: () => void;
  compact?: boolean;
}

export const CompanionChamber: React.FC<CompanionChamberProps> = ({
  skin,
  mood,
  energy,
  level,
  onSkinChange,
  onFeed,
  onScan,
  onEmote,
  compact = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglSupported, setWebglSupported] = useState<boolean>(true);
  const [activeSkin, setActiveSkin] = useState<CompanionSkin>(skin);
  const [currentMood, setCurrentMood] = useState<CompanionMood>(mood);
  const [actionMessage, setActionMessage] = useState<string>('SYSTEM READY // ALL PROTOCOLS NOMINAL');

  // Three.js instances ref
  const threeRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    companionGroup: THREE.Group;
    coreMesh: THREE.Mesh;
    ring1: THREE.Mesh;
    ring2: THREE.Mesh;
    wings: THREE.Group;
    quantumCore: THREE.Mesh;
    pointLight: THREE.PointLight;
    particles: THREE.Points;
    targetRotation: { x: number; y: number };
    spinBoost: number;
    frameId: number;
  } | null>(null);

  useEffect(() => {
    setActiveSkin(skin);
  }, [skin]);

  useEffect(() => {
    setCurrentMood(mood);
  }, [mood]);

  // Initialize Three.js scene
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    // Check WebGL support
    try {
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setWebglSupported(false);
        return;
      }
    } catch {
      setWebglSupported(false);
      return;
    }

    const width = container.clientWidth || 300;
    const height = container.clientHeight || 300;

    // 1. Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060911, 0.05);

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, compact ? 4.5 : 4.0);

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // 4. Lighting
    const ambientLight = new THREE.AmbientLight(0x1e293b, 1.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(5, 10, 7);
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0x00ff88, 3, 10);
    pointLight.position.set(0, 0, 0);
    scene.add(pointLight);

    // 5. Main Companion Group
    const companionGroup = new THREE.Group();
    scene.add(companionGroup);

    // --- Core sphere ---
    const coreGeo = new THREE.SphereGeometry(0.55, 32, 32);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0a101f,
      emissive: 0x00ff88,
      emissiveIntensity: 0.8,
      roughness: 0.2,
      metalness: 0.9,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    companionGroup.add(coreMesh);

    // --- Gyroscope Ring 1 ---
    const ring1Geo = new THREE.TorusGeometry(0.9, 0.035, 16, 64);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.6,
      metalness: 0.9,
      roughness: 0.1,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    companionGroup.add(ring1);

    // --- Gyroscope Ring 2 ---
    const ring2Geo = new THREE.TorusGeometry(1.15, 0.03, 16, 64);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0xa855f7,
      emissiveIntensity: 0.5,
      metalness: 0.8,
      roughness: 0.2,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = Math.PI / 3;
    companionGroup.add(ring2);

    // --- Sentinel Prime Wings / Fins Group ---
    const wings = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const wingGeo = new THREE.ConeGeometry(0.2, 0.75, 4);
      const wingMat = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        emissive: 0xff6b35,
        emissiveIntensity: 0.4,
        metalness: 0.9,
        roughness: 0.3,
      });
      const wing = new THREE.Mesh(wingGeo, wingMat);
      const angle = (i * Math.PI) / 2;
      wing.position.set(Math.cos(angle) * 0.95, Math.sin(angle) * 0.95, 0);
      wing.rotation.z = angle - Math.PI / 2;
      wings.add(wing);
    }
    wings.visible = activeSkin === 'sentinel';
    companionGroup.add(wings);

    // --- Apex Quantum Geometric Crystal ---
    const quantumGeo = new THREE.IcosahedronGeometry(0.4, 0);
    const quantumMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xff00bb,
      emissiveIntensity: 0.9,
      wireframe: true,
    });
    const quantumCore = new THREE.Mesh(quantumGeo, quantumMat);
    quantumCore.visible = activeSkin === 'apex';
    companionGroup.add(quantumCore);

    // 6. Pedestal hologram grid on the floor
    const pedestalGeo = new THREE.CylinderGeometry(1.4, 1.4, 0.05, 32);
    const pedestalMat = new THREE.MeshBasicMaterial({
      color: 0x00ff88,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = -1.5;
    scene.add(pedestal);

    // 7. Background Floating Dust Particles
    const particleCount = 120;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 8;
      positions[i + 1] = (Math.random() - 0.5) * 8;
      positions[i + 2] = (Math.random() - 0.5) * 6;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.04,
      transparent: true,
      opacity: 0.6,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // State refs for animation loop
    threeRef.current = {
      scene,
      camera,
      renderer,
      companionGroup,
      coreMesh,
      ring1,
      ring2,
      wings,
      quantumCore,
      pointLight,
      particles,
      targetRotation: { x: 0, y: 0 },
      spinBoost: 0,
      frameId: 0,
    };

    // Resize Handler
    const handleResize = () => {
      if (!container || !threeRef.current) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      threeRef.current.camera.aspect = w / h;
      threeRef.current.camera.updateProjectionMatrix();
      threeRef.current.renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Mouse / Touch Tracking
    const handlePointerMove = (e: MouseEvent) => {
      if (!threeRef.current || !container) return;
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      threeRef.current.targetRotation.x = y * 0.45;
      threeRef.current.targetRotation.y = x * 0.65;
    };

    container.addEventListener('mousemove', handlePointerMove);

    // Animation Loop
    let clock = new THREE.Clock();

    const animate = () => {
      const state = threeRef.current;
      if (!state) return;

      const elapsed = clock.getElapsedTime();

      // Gentle vertical hover bob
      state.companionGroup.position.y = Math.sin(elapsed * 2) * 0.12;

      // Smooth pointer rotation interpolation (Lerp)
      state.companionGroup.rotation.x += (state.targetRotation.x - state.companionGroup.rotation.x) * 0.05;
      state.companionGroup.rotation.y += (state.targetRotation.y - state.companionGroup.rotation.y + state.spinBoost) * 0.05;

      // Gyroscopic ring rotations
      state.ring1.rotation.x += 0.015;
      state.ring1.rotation.y += 0.02;
      state.ring2.rotation.y -= 0.012;
      state.ring2.rotation.z += 0.018;

      if (state.wings.visible) {
        state.wings.rotation.z -= 0.008;
      }

      if (state.quantumCore.visible) {
        state.quantumCore.rotation.x += 0.025;
        state.quantumCore.rotation.y += 0.035;
      }

      // Slow particle float
      state.particles.rotation.y = elapsed * 0.03;

      // Decay spin boost
      if (state.spinBoost > 0.01) {
        state.spinBoost *= 0.94;
      }

      state.renderer.render(state.scene, state.camera);
      state.frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handlePointerMove);
      if (threeRef.current) {
        cancelAnimationFrame(threeRef.current.frameId);
        threeRef.current.renderer.dispose();
      }
    };
  }, [compact]);

  // Update visual forms when skin changes
  useEffect(() => {
    const state = threeRef.current;
    if (!state) return;

    if (activeSkin === 'scout') {
      state.wings.visible = false;
      state.quantumCore.visible = false;
      state.ring1.visible = true;
      state.ring2.visible = true;
      state.pointLight.color.setHex(0x00ff88);
      (state.coreMesh.material as THREE.MeshStandardMaterial).emissive.setHex(0x00ff88);
    } else if (activeSkin === 'sentinel') {
      state.wings.visible = true;
      state.quantumCore.visible = false;
      state.ring1.visible = true;
      state.ring2.visible = true;
      state.pointLight.color.setHex(0xff6b35);
      (state.coreMesh.material as THREE.MeshStandardMaterial).emissive.setHex(0xff6b35);
    } else if (activeSkin === 'apex') {
      state.wings.visible = true;
      state.quantumCore.visible = true;
      state.ring1.visible = true;
      state.ring2.visible = true;
      state.pointLight.color.setHex(0xa855f7);
      (state.coreMesh.material as THREE.MeshStandardMaterial).emissive.setHex(0xa855f7);
    }
  }, [activeSkin]);

  // React to mood changes
  useEffect(() => {
    const state = threeRef.current;
    if (!state) return;

    if (currentMood === 'happy') {
      state.spinBoost = Math.PI * 4;
      state.pointLight.intensity = 5;
      setTimeout(() => {
        if (threeRef.current) threeRef.current.pointLight.intensity = 3;
      }, 1000);
    } else if (currentMood === 'focus') {
      state.pointLight.color.setHex(0x10b981);
    } else if (currentMood === 'scanning') {
      state.pointLight.color.setHex(0x00f0ff);
    }
  }, [currentMood]);

  const handleTriggerEmote = () => {
    sound.playCompanionChirp();
    setCurrentMood('happy');
    setActionMessage('COMPANION EMOTE // CHIRP PROTOCOL TRANSMITTED');
    if (threeRef.current) {
      threeRef.current.spinBoost = Math.PI * 3;
    }
    onEmote?.();
    setTimeout(() => setCurrentMood('idle'), 2500);
  };

  const handleFeedData = () => {
    sound.playClick();
    setCurrentMood('happy');
    setActionMessage('DATA CORE FED // ENERGY RECHARGED +15%');
    onFeed?.();
    setTimeout(() => setCurrentMood('idle'), 2500);
  };

  const handleScanSector = () => {
    sound.playClick();
    setCurrentMood('scanning');
    setActionMessage('DIAGNOSTIC SCAN INITIATED // SURROUNDING TELEMETRY CLEAN');
    onScan?.();
    setTimeout(() => setCurrentMood('idle'), 3000);
  };

  const handleSwitchSkin = (newSkin: CompanionSkin) => {
    sound.playSkillUnlock();
    setActiveSkin(newSkin);
    onSkinChange?.(newSkin);
    setActionMessage(`CHAMBER EVOLVED // FORM: ${newSkin.toUpperCase()}`);
  };

  return (
    <div className={`tactical-panel tactical-corner ${compact ? 'p-3' : 'p-6'} flex flex-col items-center justify-between relative overflow-hidden`} style={{ background: 'radial-gradient(circle at 50% 30%, #151028 0%, #0a0d1a 100%)' }}>
      {/* Chamber Header */}
      <div className="w-full flex items-center justify-between mb-2 z-10">
        <div className="flex items-center gap-2">
          <span className="status-dot status-dot-pulse" style={{ backgroundColor: activeSkin === 'apex' ? '#c084fc' : activeSkin === 'sentinel' ? '#ff6b35' : '#00ff88' }} />
          <div>
            <h3 className="font-display text-sm tracking-wider font-bold text-slate-100">
              {activeSkin === 'scout' && 'A.E.G.I.S. // SCOUT CORE'}
              {activeSkin === 'sentinel' && 'NEXUS-7 // SENTINEL PRIME'}
              {activeSkin === 'apex' && 'OMEGA-X // APEX QUANTUM'}
            </h3>
            <p className="text-xs text-slate-400 font-mono">CHAMBER SYNCHRONY: {energy}% // LVL {level}</p>
          </div>
        </div>

        {/* Form Selector Badges */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => handleSwitchSkin('scout')}
            className={`px-2 py-1 text-xs font-mono rounded border transition-all ${
              activeSkin === 'scout'
                ? 'bg-emerald-950/80 border-emerald-400 text-emerald-300 shadow-sm'
                : 'bg-slate-900/40 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title="Form I: Scout Core"
          >
            I. SCOUT
          </button>
          <button
            onClick={() => handleSwitchSkin('sentinel')}
            className={`px-2 py-1 text-xs font-mono rounded border transition-all ${
              activeSkin === 'sentinel'
                ? 'bg-orange-950/80 border-orange-400 text-orange-300 shadow-sm'
                : 'bg-slate-900/40 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title="Form II: Sentinel Prime"
          >
            II. SENTINEL
          </button>
          <button
            onClick={() => handleSwitchSkin('apex')}
            className={`px-2 py-1 text-xs font-mono rounded border transition-all ${
              activeSkin === 'apex'
                ? 'bg-purple-950/80 border-purple-400 text-purple-300 shadow-sm'
                : 'bg-slate-900/40 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title="Form III: Apex Quantum"
          >
            III. APEX
          </button>
        </div>
      </div>

      {/* 3D WebGL Canvas Area / Fallback */}
      <div
        ref={containerRef}
        className={`w-full relative flex items-center justify-center cursor-grab active:cursor-grabbing ${compact ? 'h-48' : 'h-72'}`}
      >
        {webglSupported ? (
          <canvas ref={canvasRef} className="w-full h-full block" />
        ) : (
          /* Graceful SVG fallback for WebGL-disabled devices */
          <div className="w-full h-full flex flex-col items-center justify-center text-center p-4">
            <div className="w-24 h-24 rounded-full border-2 border-dashed border-cyan-400 animate-spin-slow flex items-center justify-center mb-2">
              <div className="w-16 h-16 rounded-full bg-cyan-950/60 border border-cyan-400 flex items-center justify-center animate-pulse">
                <Sparkles className="w-8 h-8 text-cyan-300" />
              </div>
            </div>
            <p className="text-xs font-mono text-cyan-300">PROCEDURAL HOLOGRAPHIC EMULATION ACTIVE</p>
          </div>
        )}

        {/* Ambient Overlay Coordinates */}
        <div className="absolute bottom-2 left-2 text-[10px] font-mono text-slate-500 pointer-events-none">
          SYS.VEC // [{activeSkin.toUpperCase()}] // PITCH: DAMPED
        </div>
      </div>

      {/* Telemetry Status Bar */}
      <div className="w-full bg-slate-950/60 border border-slate-800 rounded p-2 text-center text-xs font-mono text-cyan-400 mb-3 truncate">
        {actionMessage}
      </div>

      {/* Interactive Companion Controls */}
      {!compact && (
        <div className="w-full grid grid-cols-3 gap-2 z-10">
          <button
            onClick={handleFeedData}
            className="btn-tactical btn-secondary text-xs flex items-center justify-center gap-1.5 py-2 hover:border-emerald-500 hover:text-emerald-300"
          >
            <BatteryCharging className="w-3.5 h-3.5" />
            FEED DATA
          </button>
          <button
            onClick={handleScanSector}
            className="btn-tactical btn-secondary text-xs flex items-center justify-center gap-1.5 py-2 hover:border-cyan-500 hover:text-cyan-300"
          >
            <Eye className="w-3.5 h-3.5" />
            SCAN SECTOR
          </button>
          <button
            onClick={handleTriggerEmote}
            className="btn-tactical btn-secondary text-xs flex items-center justify-center gap-1.5 py-2 hover:border-purple-500 hover:text-purple-300"
          >
            <Sparkles className="w-3.5 h-3.5" />
            EMOTE
          </button>
        </div>
      )}
    </div>
  );
};
