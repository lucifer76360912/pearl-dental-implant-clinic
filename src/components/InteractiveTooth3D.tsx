import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Html, Lightformer, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Compass, Info, RotateCcw, Sparkles, ZoomIn, ZoomOut } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

export interface ToothHotspot {
  id: 'crown' | 'enamel' | 'dentin' | 'pulp' | 'gumline' | 'root';
  label: string;
  subtitle: string;
  description: string;
  position: [number, number, number];
  svgPos: { x: string; y: string };
}

const HOTSPOTS: ToothHotspot[] = [
  {
    id: 'crown',
    label: 'Crown',
    subtitle: 'Visible Tooth Structure',
    description:
      'The upper part of the tooth visible above the gumline, contoured to support biting, chewing, and natural smile harmony.',
    position: [0.35, 1.42, 0.32],
    svgPos: { x: '50%', y: '18%' },
  },
  {
    id: 'enamel',
    label: 'Enamel',
    subtitle: 'Protective Outer Layer',
    description:
      'The smooth, mineral-rich outer shell covering the crown, protecting the tooth from everyday chewing wear and temperature sensitivity.',
    position: [0.95, 0.86, 0.15],
    svgPos: { x: '73%', y: '33%' },
  },
  {
    id: 'dentin',
    label: 'Dentin',
    subtitle: 'Supportive Core Layer',
    description:
      'Located directly beneath the enamel, dentin provides structural resilience and gives a tooth its natural warm ivory tone.',
    position: [-0.82, 0.65, 0.28],
    svgPos: { x: '30%', y: '38%' },
  },
  {
    id: 'pulp',
    label: 'Pulp',
    subtitle: 'Inner Nerve & Vessel Chamber',
    description:
      'The central chamber inside the tooth housing nerves and blood vessels; root canal treatment addresses infection or inflammation within this space.',
    position: [0.02, 0.45, 0.42],
    svgPos: { x: '50%', y: '44%' },
  },
  {
    id: 'gumline',
    label: 'Gum Tissue',
    subtitle: 'Gingival Collar',
    description:
      'The supportive soft tissue surrounding the neck of the tooth that helps protect underlying bone and maintain oral comfort.',
    position: [0.92, 0.04, 0.32],
    svgPos: { x: '76%', y: '57%' },
  },
  {
    id: 'root',
    label: 'Root',
    subtitle: 'Supporting Foundation',
    description:
      'The lower portion anchored beneath the gumline that stabilizes the tooth securely in the jaw.',
    position: [-0.48, -0.95, 0.28],
    svgPos: { x: '36%', y: '78%' },
  },
];

interface AnatomicalToothMeshProps {
  activeId: ToothHotspot['id'];
  onSelect: (id: ToothHotspot['id']) => void;
  exploreMode: boolean;
  zoomScale: number;
}

const AnatomicalToothMesh: React.FC<AnatomicalToothMeshProps> = ({
  activeId,
  onSelect,
  exploreMode,
  zoomScale,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const pointerTilt = useRef({ x: 0, y: 0 });

  const crownGeometry = useMemo(() => {
    const geom = new THREE.SphereGeometry(0.86, 64, 48);
    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);

      const ny = y / 0.86;
      const angle = Math.atan2(z, x);
      const squaring = 1 + 0.08 * Math.cos(4 * angle);
      x *= squaring;
      z *= squaring * 0.92;

      if (ny < 0) {
        const taper = 1 + ny * 0.28;
        x *= taper;
        z *= taper;
      }

      if (ny > 0.2) {
        const r = Math.sqrt(x * x + z * z);
        const cuspWave = Math.cos(2 * angle) * Math.sin(2 * angle) * 0.06;
        const fossa = Math.exp(-r * r * 5.2) * 0.24;
        const rim = Math.sin(Math.min(1, r / 0.8) * Math.PI) * 0.14;
        y = y * 0.88 + rim - fossa + Math.abs(cuspWave) * 0.5;
      }

      pos.setXYZ(i, x, y + 0.72, z);
    }
    geom.computeVertexNormals();
    return geom;
  }, []);

  const dentinGeometry = useMemo(() => {
    const geom = new THREE.SphereGeometry(0.6, 40, 32);
    geom.scale(0.95, 1.05, 0.88);
    geom.translate(0, 0.65, 0);
    return geom;
  }, []);

  const pulpGeometry = useMemo(() => {
    const geom = new THREE.SphereGeometry(0.26, 32, 24);
    geom.scale(0.85, 1.45, 0.78);
    geom.translate(0, 0.42, 0);
    return geom;
  }, []);

  const { leftRoot, rightRoot } = useMemo(() => {
    const makeRoot = (xOffset: number, curveOut: number) => {
      const points = [
        new THREE.Vector2(0.01, -1.35),
        new THREE.Vector2(0.11, -1.15),
        new THREE.Vector2(0.21, -0.7),
        new THREE.Vector2(0.29, -0.2),
        new THREE.Vector2(0.34, 0.25),
      ];
      const lathe = new THREE.LatheGeometry(points, 32);
      const pos = lathe.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const px = pos.getX(i);
        const py = pos.getY(i);
        const t = Math.max(0, (0.25 - py) / 1.6);
        pos.setX(i, px + xOffset * (0.65 + t * 0.4) + Math.pow(t, 1.8) * curveOut);
      }
      lathe.computeVertexNormals();
      return lathe;
    };
    return {
      leftRoot: makeRoot(-0.28, -0.1),
      rightRoot: makeRoot(0.28, 0.08),
    };
  }, []);

  const gumGeometry = useMemo(() => {
    const torus = new THREE.TorusGeometry(0.68, 0.16, 28, 64);
    const pos = torus.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const angle = Math.atan2(y, x);
      const wave = Math.sin(angle * 2) * 0.055;
      pos.setXYZ(i, x * 1.02, y * 0.94, z + wave);
    }
    torus.rotateX(Math.PI / 2);
    torus.computeVertexNormals();
    return torus;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const targetX = state.pointer.y * 0.12;
    const targetY = state.pointer.x * 0.22;
    pointerTilt.current.x = THREE.MathUtils.lerp(pointerTilt.current.x, targetX, 0.05);
    pointerTilt.current.y = THREE.MathUtils.lerp(pointerTilt.current.y, targetY, 0.05);

    if (!exploreMode) {
      groupRef.current.rotation.y += delta * 0.24;
    }
    groupRef.current.rotation.x = pointerTilt.current.x * 0.4;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.05;
    const nextScale = THREE.MathUtils.lerp(groupRef.current.scale.x, zoomScale, 0.08);
    groupRef.current.scale.setScalar(nextScale);
  });

  const isInnerView = activeId === 'dentin' || activeId === 'pulp';

  return (
    <group ref={groupRef} scale={0.96}>
      {/* Crown / Enamel shell */}
      <mesh geometry={crownGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={activeId === 'crown' || activeId === 'enamel' ? '#FFFFFF' : '#FAFAF7'}
          roughness={0.14}
          metalness={0.02}
          clearcoat={0.95}
          clearcoatRoughness={0.1}
          transmission={isInnerView ? 0.65 : 0.12}
          opacity={isInnerView ? 0.52 : 1}
          transparent={isInnerView}
          ior={1.54}
          sheen={0.4}
          sheenColor="#D9F0ED"
        />
      </mesh>

      {/* Dentin core */}
      <mesh geometry={dentinGeometry}>
        <meshStandardMaterial
          color={activeId === 'dentin' ? '#C6A66B' : '#EAE0C8'}
          emissive={activeId === 'dentin' ? '#C6A66B' : '#000000'}
          emissiveIntensity={activeId === 'dentin' ? 0.28 : 0}
          opacity={activeId === 'pulp' ? 0.5 : 1}
          transparent={activeId === 'pulp'}
          roughness={0.45}
        />
      </mesh>

      {/* Inner Pulp chamber */}
      <mesh geometry={pulpGeometry}>
        <meshStandardMaterial
          color={activeId === 'pulp' ? '#167C80' : '#D97B7A'}
          emissive={activeId === 'pulp' ? '#167C80' : '#000000'}
          emissiveIntensity={activeId === 'pulp' ? 0.45 : 0}
          roughness={0.35}
        />
      </mesh>

      {/* Roots */}
      <mesh geometry={leftRoot} castShadow>
        <meshStandardMaterial
          color={activeId === 'root' ? '#F6EEDF' : '#EFE7D6'}
          emissive={activeId === 'root' ? '#167C80' : '#000000'}
          emissiveIntensity={activeId === 'root' ? 0.14 : 0}
          roughness={0.36}
        />
      </mesh>
      <mesh geometry={rightRoot} castShadow>
        <meshStandardMaterial
          color={activeId === 'root' ? '#F6EEDF' : '#EFE7D6'}
          emissive={activeId === 'root' ? '#167C80' : '#000000'}
          emissiveIntensity={activeId === 'root' ? 0.14 : 0}
          roughness={0.36}
        />
      </mesh>

      {/* Soft Gum tissue collar */}
      <mesh geometry={gumGeometry} position={[0, 0.05, 0]} receiveShadow>
        <meshPhysicalMaterial
          color={activeId === 'gumline' ? '#E9ABA6' : '#E6BDB9'}
          roughness={0.38}
          clearcoat={0.35}
          emissive={activeId === 'gumline' ? '#167C80' : '#000000'}
          emissiveIntensity={activeId === 'gumline' ? 0.12 : 0}
        />
      </mesh>

      {/* Orbital aqua highlight ring */}
      <mesh rotation={[Math.PI / 2.2, 0.2, 0]} position={[0, 0.25, 0]}>
        <torusGeometry args={[1.42, 0.008, 12, 96]} />
        <meshBasicMaterial color="#167C80" transparent opacity={0.22} />
      </mesh>

      {/* Hotspots */}
      {HOTSPOTS.map((spot) => {
        const isActive = activeId === spot.id;
        return (
          <Html
            key={spot.id}
            position={spot.position}
            center
            zIndexRange={[20, 0]}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(spot.id);
              }}
              onMouseEnter={() => onSelect(spot.id)}
              aria-label={`Inspect ${spot.label}`}
              className={`group flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(20,42,64,0.22)] transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'scale-105 border-[#167C80] bg-[#142A40] text-[#FAFAF7]'
                  : 'border-[#142A40]/15 bg-[#FAFAF7]/95 text-[#142A40] hover:border-[#167C80] hover:bg-[#D9F0ED]'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isActive ? 'bg-[#D9F0ED]' : 'bg-[#167C80]'
                }`}
              />
              <span>{spot.label}</span>
            </button>
          </Html>
        );
      })}
    </group>
  );
};

export const InteractiveTooth3D: React.FC = () => {
  const [activeId, setActiveId] = useState<ToothHotspot['id']>('crown');
  const [exploreMode, setExploreMode] = useState(false);
  const [zoomScale, setZoomScale] = useState(0.96);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const checkViewport = () => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setIsDesktop(window.innerWidth >= 768 && !reducedMotion);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  const activeSpot = HOTSPOTS.find((h) => h.id === activeId) || HOTSPOTS[0];

  const handleExploreCycle = () => {
    setExploreMode(true);
    const currentIndex = HOTSPOTS.findIndex((h) => h.id === activeId);
    const nextSpot = HOTSPOTS[(currentIndex + 1) % HOTSPOTS.length];
    setActiveId(nextSpot.id);
  };

  return (
    <section
      id="understand-smile"
      className="relative overflow-hidden bg-[#FAFAF7] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            label="Interactive Dental Technology"
            title="WHERE PRECISION MEETS YOUR SMILE."
            subtitle="Explore the anatomical structure of a tooth to understand how preventive, endodontic, and restorative treatments support your oral health."
          />

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleExploreCycle}
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#167C80] px-5 py-3.5 font-[family-name:var(--font-button)] text-xs font-semibold tracking-[0.09em] text-white uppercase shadow-[0_12px_26px_-10px_rgba(22,124,128,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#12686B] cursor-pointer"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Explore Anatomy</span>
            </button>

            {isDesktop && (
              <>
                <button
                  type="button"
                  onClick={() => setZoomScale((s) => Math.min(1.22, Number((s + 0.1).toFixed(2))))}
                  aria-label="Zoom in 3D dental model"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#142A40]/15 bg-[#F2F0EA] text-[#142A40] transition-colors hover:bg-[#D9F0ED]/60 cursor-pointer"
                >
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomScale((s) => Math.max(0.76, Number((s - 0.1).toFixed(2))))}
                  aria-label="Zoom out 3D dental model"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#142A40]/15 bg-[#F2F0EA] text-[#142A40] transition-colors hover:bg-[#D9F0ED]/60 cursor-pointer"
                >
                  <ZoomOut className="h-4 w-4" aria-hidden="true" />
                </button>
              </>
            )}

            {exploreMode && isDesktop && (
              <button
                type="button"
                onClick={() => {
                  setExploreMode(false);
                  setZoomScale(0.96);
                  setActiveId('crown');
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-[#142A40]/15 bg-[#F2F0EA] px-4 py-3.5 text-xs font-semibold text-[#142A40] transition-colors hover:bg-[#D9F0ED]/50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="relative lg:col-span-7">
            <div className="relative h-[400px] sm:h-[480px] lg:h-[520px] w-full overflow-hidden rounded-[2rem] border border-[#142A40]/8 bg-gradient-to-br from-[#FFFFFF] via-[#F2F0EA]/70 to-[#D9F0ED]/35 shadow-[0_24px_60px_-24px_rgba(20,42,64,0.14)]">
              <div className="pointer-events-none absolute bottom-4 left-5 z-10 inline-flex items-center gap-2 rounded-full border border-[#142A40]/10 bg-[#FAFAF7]/90 px-3.5 py-1.5 text-[11px] font-medium text-[#142A40] backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#167C80]" aria-hidden="true" />
                <span>
                  {isDesktop
                    ? 'Drag to rotate · Use zoom controls or tap anatomical regions'
                    : 'Tap any point to explore tooth structure'}
                </span>
              </div>

              {isDesktop ? (
                <Canvas
                  shadows
                  dpr={[1, 1.75]}
                  camera={{ position: [0, 0.55, 4.4], fov: 38 }}
                >
                  <color attach="background" args={['#F7F6F1']} />
                  <ambientLight intensity={0.65} />
                  <directionalLight
                    position={[4, 6, 4]}
                    intensity={1.35}
                    castShadow
                    color="#FFFFFF"
                  />
                  <directionalLight
                    position={[-4, 2, -3]}
                    intensity={0.6}
                    color="#D9F0ED"
                  />
                  <pointLight position={[0, -3, 2]} intensity={0.35} color="#C6A66B" />

                  <Suspense fallback={null}>
                    <Environment resolution={256}>
                      <Lightformer
                        form="rect"
                        intensity={2}
                        position={[0, 4, 3]}
                        scale={[6, 3, 1]}
                        color="#FFFFFF"
                      />
                      <Lightformer
                        form="circle"
                        intensity={1.2}
                        position={[-4, 1, 2]}
                        scale={3}
                        color="#D9F0ED"
                      />
                      <Lightformer
                        form="ring"
                        intensity={0.8}
                        position={[4, -1, 2]}
                        scale={2.5}
                        color="#F2F0EA"
                      />
                    </Environment>

                    <AnatomicalToothMesh
                      activeId={activeId}
                      onSelect={setActiveId}
                      exploreMode={exploreMode}
                      zoomScale={zoomScale}
                    />

                    <ContactShadows
                      position={[0, -1.65, 0]}
                      opacity={0.28}
                      scale={6}
                      blur={2.4}
                      far={3}
                      color="#142A40"
                    />
                  </Suspense>

                  <OrbitControls
                    enableZoom
                    minDistance={3.2}
                    maxDistance={5.8}
                    enablePan={false}
                    minPolarAngle={Math.PI / 3.2}
                    maxPolarAngle={Math.PI / 1.75}
                    onStart={() => setExploreMode(true)}
                  />
                </Canvas>
              ) : (
                <div className="relative flex h-full w-full items-center justify-center p-6">
                  <svg
                    viewBox="0 0 280 320"
                    className="h-full max-h-[320px] w-auto drop-shadow-[0_18px_28px_rgba(20,42,64,0.12)]"
                    aria-label="Interactive anatomical tooth diagram"
                  >
                    <path
                      d="M95 168 C90 218, 86 278, 102 292 C114 300, 128 242, 140 212 C152 242, 166 300, 178 292 C194 278, 190 218, 185 168 Z"
                      fill={activeId === 'root' ? '#D9F0ED' : '#EFE7D6'}
                      stroke="#142A40"
                      strokeOpacity="0.18"
                      strokeWidth="2"
                    />
                    <path
                      d="M52 162 Q140 184 228 162 Q232 182 214 188 Q140 206 66 188 Q48 182 52 162 Z"
                      fill={activeId === 'gumline' ? '#D68D88' : '#E6BDB9'}
                    />
                    <path
                      d="M72 110 C70 58, 104 38, 124 44 C135 48, 138 54, 140 54 C142 54, 145 48, 156 44 C176 38, 210 58, 208 110 C206 144, 195 164, 182 168 C154 176, 126 176, 98 168 C85 164, 74 144, 72 110 Z"
                      fill="#FAFAF7"
                      stroke={
                        activeId === 'crown' || activeId === 'enamel'
                          ? '#167C80'
                          : '#142A40'
                      }
                      strokeOpacity={
                        activeId === 'crown' || activeId === 'enamel' ? 0.9 : 0.2
                      }
                      strokeWidth="3"
                    />
                    <path
                      d="M96 116 C96 82, 118 70, 140 76 C162 70, 184 82, 184 116 C183 142, 168 156, 140 158 C112 156, 97 142, 96 116 Z"
                      fill={activeId === 'dentin' ? '#C6A66B' : '#EAE0C8'}
                      fillOpacity="0.65"
                    />
                    <ellipse
                      cx="140"
                      cy="128"
                      rx="16"
                      ry="26"
                      fill={activeId === 'pulp' ? '#167C80' : '#D97B7A'}
                      fillOpacity="0.75"
                    />
                  </svg>

                  {HOTSPOTS.map((spot) => {
                    const isActive = activeId === spot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActiveId(spot.id)}
                        style={{ left: spot.svgPos.x, top: spot.svgPos.y }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-3 py-1 text-[11px] font-semibold shadow-md transition-all ${
                          isActive
                            ? 'scale-105 border-[#167C80] bg-[#142A40] text-white'
                            : 'border-[#142A40]/15 bg-[#FAFAF7] text-[#142A40]'
                        }`}
                      >
                        {spot.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[2rem] border border-[#142A40]/10 bg-[#FFFFFF] p-7 sm:p-9 shadow-[0_22px_50px_-20px_rgba(20,42,64,0.12)]">
              <div className="flex flex-wrap gap-2">
                {HOTSPOTS.map((spot) => {
                  const isActive = spot.id === activeId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveId(spot.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-[#142A40] text-[#FAFAF7] shadow-sm'
                          : 'bg-[#F2F0EA] text-[#28343C] hover:bg-[#D9F0ED]'
                      }`}
                    >
                      {spot.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 border-t border-[#142A40]/10 pt-7">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#167C80] uppercase">
                  {activeSpot.subtitle}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[#142A40] sm:text-3xl">
                  {activeSpot.label}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#28343C]/90">
                  {activeSpot.description}
                </p>
              </div>

              <div className="mt-8 flex items-start gap-3 rounded-2xl bg-[#D9F0ED]/45 p-4 text-xs leading-relaxed text-[#142A40]/85">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#167C80]" aria-hidden="true" />
                <p>
                  Interactive model for general educational purposes only. It is not a
                  diagnostic tool.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
