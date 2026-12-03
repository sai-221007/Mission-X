import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { sound } from '../../services/audio';
import { Zap, Shield, Sparkles, RefreshCw, Eye, BatteryCharging, Radio } from 'lucide-react';

export const CompanionChamber = ({
  skin = 'scout',
  mood = 'idle',
  energy = 85,
  level = 1,
  onSkinChange,
  onFeed,
  onScan,
  onEmote,
  compact = false,
}) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [webglSupported, setWebglSupported] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      return Boolean(gl);
    } catch {
      return false;
    }
  });
  const [activeSkin, setActiveSkin] = useState(skin);
  const [currentMood, setCurrentMood] = useState(mood);
  const [actionMessage, setActionMessage] = useState('SYSTEM READY // ALL PROTOCOLS NOMINAL');
  const [isHovered, setIsHovered] = useState(false);

  const threeRef = useRef(null);

  useEffect(() => {
    setActiveSkin(skin);
  }, [skin]);

  useEffect(() => {
    setCurrentMood(mood);
  }, [mood]);

  // Safe Three.js initialization with full error containment
  useEffect(() => {
    if (!webglSupported) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let renderer = null;
    let frameId = null;

    try {
      const width = container.clientWidth || 300;
      const height = container.clientHeight || 300;

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x060911, 0.05);

      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 0, compact ? 4.5 : 4.0);

      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'default'
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const ambientLight = new THREE.AmbientLight(0x1e293b, 1.2);
      scene.add(ambientLight);

      const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
      dirLight.position.set(5, 10, 7);
      scene.add(dirLight);

      const pointLight = new THREE.PointLight(0x00ff88, 3, 10);
      pointLight.position.set(0, 0, 0);
      scene.add(pointLight);

      const companionGroup = new THREE.Group();
      scene.add(companionGroup);

      // Core sphere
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

      // Ring 1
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

      // Ring 2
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

      // Sentinel Wings
      const wings = new THREE.Group();
      const wingGeo = new THREE.BoxGeometry(0.12, 0.7, 0.08);
      const wingMat = new THREE.MeshStandardMaterial({
        color: 0xff6b35,
        emissive: 0xff6b35,
        emissiveIntensity: 0.6,
        metalness: 0.8,
      });

      const wingLeft = new THREE.Mesh(wingGeo, wingMat);
      wingLeft.position.set(-1.1, 0, 0);
      wingLeft.rotation.z = Math.PI / 6;

      const wingRight = new THREE.Mesh(wingGeo, wingMat);
      wingRight.position.set(1.1, 0, 0);
      wingRight.rotation.z = -Math.PI / 6;

      wings.add(wingLeft);
      wings.add(wingRight);
      wings.visible = activeSkin === 'sentinel' || activeSkin === 'apex';
      companionGroup.add(wings);

      // Apex Quantum Polyhedral Core
      const quantumGeo = new THREE.IcosahedronGeometry(0.85, 0);
      const quantumMat = new THREE.MeshStandardMaterial({
        color: 0xc084fc,
        emissive: 0xc084fc,
        emissiveIntensity: 0.7,
        wireframe: true,
      });
      const quantumCore = new THREE.Mesh(quantumGeo, quantumMat);
      quantumCore.visible = activeSkin === 'apex';
      companionGroup.add(quantumCore);

      // Ambient Particle Dust
      const particleCount = 100;
      const particleGeo = new THREE.BufferGeometry();
      const posArray = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 6;
      }
      particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
      const particleMat = new THREE.PointsMaterial({
        size: 0.03,
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.7,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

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
        isHovered: false,
        activeSkin: activeSkin,
      };

      const handleResize = () => {
        if (!container || !threeRef.current) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        threeRef.current.camera.aspect = w / h;
        threeRef.current.camera.updateProjectionMatrix();
        threeRef.current.renderer.setSize(w, h);
      };

      window.addEventListener('resize', handleResize);

      const handlePointerMove = (e) => {
        if (!threeRef.current || !container) return;
        const rect = container.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        threeRef.current.targetRotation.x = y * 0.45;
        threeRef.current.targetRotation.y = x * 0.65;
        threeRef.current.targetRotation.z = -x * 0.45;
      };

      container.addEventListener('mousemove', handlePointerMove);

      const startTime = performance.now();

      const animate = () => {
        const state = threeRef.current;
        if (!state) return;

        const elapsed = (performance.now() - startTime) * 0.001;
        state.companionGroup.position.y = Math.sin(elapsed * 2) * 0.12;
        state.companionGroup.rotation.x += (state.targetRotation.x - state.companionGroup.rotation.x) * 0.05;
        state.companionGroup.rotation.y += (state.targetRotation.y - state.companionGroup.rotation.y + state.spinBoost) * 0.05;

        // Dynamic Zoom-out on cursor hover across ALL forms (Scout, Sentinel, Apex)
        const targetScale = state.isHovered ? 0.62 : 1.0;
        state.companionGroup.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);

        const baseCamZ = compact ? 4.5 : 4.0;
        const targetCamZ = state.isHovered ? (baseCamZ + 2.5) : baseCamZ;
        state.camera.position.z += (targetCamZ - state.camera.position.z) * 0.08;

        // Active 3D Vector Roll on cursor hover across ALL forms (Scout, Sentinel, Apex)
        if (state.isHovered) {
          // Continuous dynamic roll around Z-axis
          state.companionGroup.rotation.z += 0.045;
          // Additional yaw and pitch gyroscope roll boost
          state.companionGroup.rotation.y += 0.035;
          state.companionGroup.rotation.x += Math.sin(elapsed * 3) * 0.015;
        } else {
          // Gracefully settle roll angle back towards 0
          state.companionGroup.rotation.z += (0 - state.companionGroup.rotation.z) * 0.06;
        }

        // All three vector rings / components roll dynamically
        const ring1Speed = state.isHovered ? 0.07 : 0.015;
        state.ring1.rotation.x += ring1Speed;
        state.ring1.rotation.y += ring1Speed * 1.3;
        state.ring1.rotation.z += state.isHovered ? 0.05 : 0.005;

        const ring2Speed = state.isHovered ? 0.06 : 0.012;
        state.ring2.rotation.y -= ring2Speed;
        state.ring2.rotation.z += ring2Speed * 1.5;
        state.ring2.rotation.x += state.isHovered ? 0.04 : 0.004;

        // Form 3rd vector elements also roll
        state.coreMesh.rotation.y += state.isHovered ? 0.06 : 0.01;
        state.coreMesh.rotation.z += state.isHovered ? 0.05 : 0;

        if (state.wings.visible) {
          state.wings.rotation.z -= state.isHovered ? 0.06 : 0.008;
          state.wings.rotation.x += state.isHovered ? 0.03 : 0;
        }

        if (state.quantumCore.visible) {
          const qSpeed = state.isHovered ? 0.08 : 0.025;
          state.quantumCore.rotation.x += qSpeed;
          state.quantumCore.rotation.y += qSpeed * 1.4;
          state.quantumCore.rotation.z += state.isHovered ? 0.06 : 0.01;
        }

        state.particles.rotation.y = elapsed * (state.isHovered ? 0.09 : 0.03);

        if (state.spinBoost > 0.01) {
          state.spinBoost *= 0.94;
        }

        state.renderer.render(state.scene, state.camera);
        frameId = requestAnimationFrame(animate);
      };

      animate();
      setWebglSupported(true);

      return () => {
        window.removeEventListener('resize', handleResize);
        container.removeEventListener('mousemove', handlePointerMove);
        if (frameId) {
          cancelAnimationFrame(frameId);
        }
        if (renderer) {
          try {
            renderer.dispose();
            renderer.forceContextLoss();
          } catch {
            // Ignore
          }
        }
        threeRef.current = null;
      };
    } catch (err) {
      console.warn('Mission X WebGL engine fallback active:', err);
      setWebglSupported(false);
      threeRef.current = null;
    }
  }, [compact]);

  // Skin updates
  useEffect(() => {
    const state = threeRef.current;
    if (!state) return;
    state.activeSkin = activeSkin;

    if (activeSkin === 'scout') {
      state.wings.visible = false;
      state.quantumCore.visible = false;
      state.ring1.visible = true;
      state.ring2.visible = true;
      state.pointLight.color.setHex(0x00ff88);
      state.coreMesh.material.emissive.setHex(0x00ff88);
    } else if (activeSkin === 'sentinel') {
      state.wings.visible = true;
      state.quantumCore.visible = false;
      state.ring1.visible = true;
      state.ring2.visible = true;
      state.pointLight.color.setHex(0xff6b35);
      state.coreMesh.material.emissive.setHex(0xff6b35);
    } else if (activeSkin === 'apex') {
      state.wings.visible = true;
      state.quantumCore.visible = true;
      state.ring1.visible = true;
      state.ring2.visible = true;
      state.pointLight.color.setHex(0xc084fc);
      state.coreMesh.material.emissive.setHex(0xc084fc);
    }
  }, [activeSkin]);

  // Mood updates
  useEffect(() => {
    const state = threeRef.current;
    if (!state) return;

    if (currentMood === 'happy') {
      state.spinBoost = Math.PI * 2;
      state.pointLight.intensity = 6;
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

  const handleSwitchSkin = (newSkin) => {
    sound.playSkillUnlock();
    setActiveSkin(newSkin);
    onSkinChange?.(newSkin);
    setActionMessage(`CHAMBER EVOLVED // FORM: ${newSkin.toUpperCase()}`);
  };

  const getThemeColor = () => {
    if (activeSkin === 'apex') return '#c084fc';
    if (activeSkin === 'sentinel') return '#ff6b35';
    return '#00ff88';
  };

  return (
    <div className={`tactical-panel tactical-corner ${compact ? 'p-3' : 'p-6'} flex flex-col items-center justify-between relative overflow-hidden bg-gradient-to-b from-[#151028] to-[#0a0d1a]`}>
      <div className="w-full flex items-center justify-between mb-2 z-10">
        <div className="flex items-center gap-2">
          <span 
            className="w-2 h-2 rounded-full inline-block animate-pulse" 
            style={{ backgroundColor: getThemeColor() }} 
          />
          <div>
            <h3 className="font-display text-xs md:text-sm tracking-wider font-bold text-slate-100">
              {activeSkin === 'scout' && 'A.E.G.I.S. // SCOUT CORE'}
              {activeSkin === 'sentinel' && 'NEXUS-7 // SENTINEL PRIME'}
              {activeSkin === 'apex' && 'OMEGA-X // APEX QUANTUM'}
            </h3>
            <p className="text-[10px] text-slate-400 font-mono">CHAMBER SYNCHRONY: {energy}% // LVL {level}</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => handleSwitchSkin('scout')}
            className={`px-2 py-0.5 text-[10px] font-mono rounded border transition-all duration-300 transform hover:scale-75 active:scale-70 ${
              activeSkin === 'scout'
                ? 'bg-amber-950/80 border-amber-400 text-amber-300 shadow-sm'
                : 'bg-slate-900/40 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title="Form I: Scout Core // Cursor hover zooms out & rolls vector"
          >
            I. SCOUT
          </button>
          <button
            onClick={() => handleSwitchSkin('sentinel')}
            className={`px-2 py-0.5 text-[10px] font-mono rounded border transition-all duration-300 transform hover:scale-75 active:scale-70 ${
              activeSkin === 'sentinel'
                ? 'bg-orange-950/80 border-orange-400 text-orange-300 shadow-sm'
                : 'bg-slate-900/40 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title="Form II: Sentinel Prime // Cursor hover zooms out & rolls vector"
          >
            II. SENTINEL
          </button>
          <button
            onClick={() => handleSwitchSkin('apex')}
            className={`px-2 py-0.5 text-[10px] font-mono rounded border transition-all duration-300 transform hover:scale-75 active:scale-70 ${
              activeSkin === 'apex'
                ? 'bg-purple-950/80 border-purple-400 text-purple-300 shadow-sm'
                : 'bg-slate-900/40 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title="Form III: Apex Quantum // Cursor hover zooms out & rolls vector"
          >
            III. APEX
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        onMouseEnter={() => {
          setIsHovered(true);
          if (threeRef.current) threeRef.current.isHovered = true;
        }}
        onMouseLeave={() => {
          setIsHovered(false);
          if (threeRef.current) threeRef.current.isHovered = false;
        }}
        className={`w-full relative flex items-center justify-center cursor-grab active:cursor-grabbing transition-transform duration-500 ease-out origin-center ${
          isHovered ? 'scale-75' : 'scale-100'
        } ${compact ? 'h-48' : 'h-72'}`}
      >
        {webglSupported ? (
          <canvas ref={canvasRef} className="w-full h-full block" />
        ) : (
          /* Bespoke Procedural Holographic Vector Matrix Fallback with Dynamic Roll */
          <div className="w-full h-full flex flex-col items-center justify-center text-center p-4 relative select-none">
            {/* Background Grid & Scanlines */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,136,0.08)_0,transparent_70%)] pointer-events-none" />

            {/* Rotating Outer Gyroscope Rings with Vector Roll on Hover */}
            <div className={`relative w-36 h-36 flex items-center justify-center transition-all duration-500 ease-out origin-center ${
              isHovered ? 'scale-60 rotate-45' : 'scale-100 rotate-0'
            }`}>
              {/* Vector Ring 1 */}
              <div 
                className={`absolute inset-0 rounded-full border border-dashed transition-all duration-300 ${isHovered ? 'animate-spin shadow-[0_0_20px_currentColor]' : 'animate-spin-slow'}`}
                style={{ borderColor: getThemeColor(), opacity: 0.8, animationDuration: isHovered ? '1.8s' : '20s' }}
              />
              {/* Vector Ring 2 */}
              <div 
                className={`absolute inset-3 rounded-full border border-dotted transition-all duration-300 ${isHovered ? 'animate-spin shadow-[0_0_15px_#38bdf8]' : 'animate-spin'}`}
                style={{ borderColor: '#38bdf8', opacity: 0.7, animationDuration: isHovered ? '1.3s' : '14s', animationDirection: 'reverse' }}
              />
              {/* Vector Ring 3 */}
              <div 
                className={`absolute inset-6 rounded-full border border-dashed transition-all duration-300 ${isHovered ? 'animate-spin shadow-[0_0_15px_#a855f7]' : 'animate-spin'}`}
                style={{ borderColor: '#a855f7', opacity: 0.6, animationDuration: isHovered ? '0.9s' : '8s' }}
              />

              {/* Pulsing Core Sphere */}
              <div 
                className={`w-16 h-16 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${isHovered ? 'rotate-180 scale-90' : 'rotate-0 scale-100'}`}
                style={{ 
                  backgroundColor: '#0a0f1d', 
                  borderColor: getThemeColor(),
                  boxShadow: isHovered ? `0 0 35px ${getThemeColor()}` : `0 0 20px ${getThemeColor()}`
                }}
              >
                {activeSkin === 'apex' ? (
                  <Zap className={`w-7 h-7 text-purple-300 transition-transform duration-500 ${isHovered ? 'rotate-90 scale-90' : 'animate-bounce'}`} />
                ) : activeSkin === 'sentinel' ? (
                  <Shield className={`w-7 h-7 text-orange-300 transition-transform duration-500 ${isHovered ? 'rotate-45 scale-90' : 'animate-pulse'}`} />
                ) : (
                  <Sparkles className={`w-7 h-7 text-emerald-300 transition-transform duration-500 ${isHovered ? 'rotate-180 scale-90' : 'animate-pulse'}`} />
                )}
              </div>
            </div>

            <div className="mt-3 flex items-center gap-1.5 text-[11px] font-mono font-bold" style={{ color: getThemeColor() }}>
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              <span>HOLOGRAPHIC VECTOR TELEMETRY ONLINE</span>
            </div>
          </div>
        )}

        <div className="absolute bottom-2 left-2 text-[10px] font-mono text-slate-500 pointer-events-none">
          SYS.VEC // [{activeSkin.toUpperCase()}] {isHovered ? '// ZOOM-OUT ACTIVE // VECTOR ROLL ONLINE' : '// PITCH: DAMPED'}
        </div>
      </div>

      <div className="w-full bg-slate-950/60 border border-slate-800 rounded p-1.5 text-center text-xs font-mono text-cyan-400 mb-3 truncate">
        {actionMessage}
      </div>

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
