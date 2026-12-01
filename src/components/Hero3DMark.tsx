import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { usePrefersReducedMotion } from '../hooks/useAnimationHooks';
import { mouseEngine } from '../utils/mouseEngine';
import { publicUrl } from '../utils/publicUrl';

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createMaksabMShapes(): { mainShape: THREE.Shape; legShape: THREE.Shape } {
  const mainShape = new THREE.Shape();
  mainShape.moveTo(-2.3, -1.1);
  mainShape.lineTo(-1.45, -1.1);
  mainShape.quadraticCurveTo(-1.2, -1.1, -1.0, -0.88);
  mainShape.lineTo(-0.2, 0.08);
  mainShape.lineTo(-0.2, -0.9);
  mainShape.quadraticCurveTo(-0.2, -1.1, 0.0, -1.1);
  mainShape.lineTo(0.45, -1.1);
  mainShape.quadraticCurveTo(0.7, -1.1, 0.9, -0.86);
  mainShape.lineTo(2.08, 0.72);
  mainShape.quadraticCurveTo(2.24, 0.96, 1.98, 1.12);
  mainShape.lineTo(1.56, 1.12);
  mainShape.quadraticCurveTo(1.32, 1.12, 1.14, 0.88);
  mainShape.lineTo(0.28, -0.2);
  mainShape.lineTo(0.28, 0.88);
  mainShape.quadraticCurveTo(0.28, 1.12, 0.04, 1.12);
  mainShape.lineTo(-0.42, 1.12);
  mainShape.quadraticCurveTo(-0.68, 1.12, -0.84, 0.9);
  mainShape.lineTo(-1.62, -0.05);
  mainShape.lineTo(-2.22, -0.05);
  mainShape.quadraticCurveTo(-2.42, -0.05, -2.42, -0.24);
  mainShape.lineTo(-2.42, -0.92);
  mainShape.quadraticCurveTo(-2.42, -1.1, -2.3, -1.1);

  const legShape = new THREE.Shape();
  legShape.moveTo(1.32, -0.45);
  legShape.lineTo(1.32, -0.92);
  legShape.quadraticCurveTo(1.32, -1.1, 1.52, -1.1);
  legShape.lineTo(2.15, -1.1);
  legShape.quadraticCurveTo(2.4, -1.1, 2.4, -0.86);
  legShape.lineTo(2.4, -0.18);
  legShape.quadraticCurveTo(2.4, -0.02, 2.22, -0.02);
  legShape.lineTo(1.74, -0.02);
  legShape.quadraticCurveTo(1.56, -0.02, 1.44, -0.18);
  legShape.lineTo(1.32, -0.45);

  return { mainShape, legShape };
}

export const Hero3DMark: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;
    let disposed = false;
    let cleanupFn: (() => void) | null = null;
    let started = false;

    const initScene = () => {
      if (started || disposed || !container) return;
      started = true;

      try {
        const isSoftwareGl = detectSoftwareGl();
        renderer = new THREE.WebGLRenderer({
          antialias: !isSoftwareGl,
          alpha: true,
          powerPreference: 'high-performance',
        });
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.2;
        renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = false;
        renderer.setClearColor(0x000000, 0);

        const width = container.clientWidth || 420;
        const height = container.clientHeight || 420;
        renderer.setSize(width, height);
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
        camera.position.set(0, 0.12, 7.6);

        let envTexture: THREE.Texture | null = null;
        if (!isSoftwareGl) {
          const pmremGenerator = new THREE.PMREMGenerator(renderer);
          envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
          scene.environment = envTexture;
          pmremGenerator.dispose();
        }

        // Soft studio fill + warm yellow rim spotlight matching deck cover aesthetic
        const hemi = new THREE.HemisphereLight(0xf5f5f5, 0x050505, isSoftwareGl ? 0.85 : 0.55);
        scene.add(hemi);

        const studioTop = new THREE.DirectionalLight(0xffffff, 1.35);
        studioTop.position.set(1.8, 4.2, 4.5);
        scene.add(studioTop);

        const rimLightBack = new THREE.DirectionalLight(0xffdd00, 2.8);
        rimLightBack.position.set(3.8, 3.6, -2.5);
        scene.add(rimLightBack);

        const rimSpotlight = new THREE.PointLight(0xffdd00, 4.2, 16, 1.5);
        rimSpotlight.position.set(-2.4, 1.4, 3.0);
        scene.add(rimSpotlight);

        const mGroup = new THREE.Group();
        const { mainShape, legShape } = createMaksabMShapes();

        const extrudeSettings: THREE.ExtrudeGeometryOptions = {
          depth: 0.78,
          bevelEnabled: true,
          bevelSegments: isSoftwareGl ? 2 : 5,
          steps: 1,
          bevelSize: 0.14,
          bevelThickness: 0.14,
          curveSegments: isSoftwareGl ? 8 : 20,
        };

        const mainGeo = new THREE.ExtrudeGeometry(mainShape, extrudeSettings);
        const legGeo = new THREE.ExtrudeGeometry(legShape, extrudeSettings);
        mainGeo.translate(0, 0, -0.39);
        legGeo.translate(0, 0, -0.39);

        // Matte charcoal-black finish — zero glossy neon clearcoat
        const obsidianMaterial = new THREE.MeshStandardMaterial({
          color: 0x0b0b0b,
          roughness: 0.64,
          metalness: 0.14,
          envMapIntensity: isSoftwareGl ? 0 : 0.42,
        });

        const mainMesh = new THREE.Mesh(mainGeo, obsidianMaterial);
        const legMesh = new THREE.Mesh(legGeo, obsidianMaterial);

        mGroup.add(mainMesh);
        mGroup.add(legMesh);
        mGroup.rotation.set(0.08, -0.18, 0.02);
        scene.add(mGroup);

        if (!isSoftwareGl) {
          renderer.compile(scene, camera);
        }

        const pointer = { x: 0, y: 0 };
        const unsub = mouseEngine.subscribe((ptr) => {
          if (!ptr.active) return;
          pointer.x = (ptr.x / Math.max(1, window.innerWidth)) * 2 - 1;
          pointer.y = -(ptr.y / Math.max(1, window.innerHeight)) * 2 + 1;
        });

        const onResize = () => {
          if (!container || !renderer) return;
          const w = container.clientWidth || 420;
          const h = container.clientHeight || 420;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener('resize', onResize);

        const startTime = performance.now();
        let prevTime = startTime;

        function afterDraw(cb: () => void) {
          if (!renderer) return;
          const gl = renderer.getContext() as WebGL2RenderingContext;
          if (!gl || typeof gl.fenceSync !== 'function') {
            frameId = window.setTimeout(cb, 100);
            return;
          }
          const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
          gl.flush();
          const poll = () => {
            if (disposed) return;
            const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
            if (state === gl.UNSIGNALED) {
              frameId = window.setTimeout(poll, 8);
            } else {
              if (sync) gl.deleteSync(sync);
              frameId = window.setTimeout(cb, 100);
            }
          };
          frameId = window.setTimeout(poll, 8);
        }

        const maxAngleRad = (18 * Math.PI) / 180;

        const tick = () => {
          if (disposed || !renderer) return;

          if (!mouseEngine.isHidden()) {
            const now = performance.now();
            const elapsed = (now - startTime) * 0.001;
            const delta = Math.min(0.05, (now - prevTime) * 0.001 || 0.016);
            prevTime = now;

            if (!reduced) {
              const targetRotY = -0.14 + Math.sin(elapsed * 0.65) * 0.14 + pointer.x * maxAngleRad;
              const targetRotX = 0.08 + Math.cos(elapsed * 0.5) * 0.06 - pointer.y * maxAngleRad;
              mGroup.rotation.y = THREE.MathUtils.damp(mGroup.rotation.y, targetRotY, 5.2, delta);
              mGroup.rotation.x = THREE.MathUtils.damp(mGroup.rotation.x, targetRotX, 5.2, delta);
              mGroup.position.x = THREE.MathUtils.damp(mGroup.position.x, pointer.x * 0.16, 4.5, delta);
              mGroup.position.y = Math.sin(elapsed * 1.05) * 0.09 + pointer.y * 0.08;

              rimSpotlight.position.x = THREE.MathUtils.damp(rimSpotlight.position.x, pointer.x * 4.8, 6.0, delta);
              rimSpotlight.position.y = THREE.MathUtils.damp(rimSpotlight.position.y, pointer.y * 3.8, 6.0, delta);
              rimLightBack.position.x = THREE.MathUtils.damp(rimLightBack.position.x, pointer.x * 4.5 + 2.0, 4.5, delta);
            }

            renderer.render(scene, camera);
            if (reduced) return;
          }

          if (isSoftwareGl) {
            afterDraw(tick);
          } else {
            frameId = requestAnimationFrame(tick);
          }
        };

        tick();

        cleanupFn = () => {
          unsub();
          window.removeEventListener('resize', onResize);
          mainGeo.dispose();
          legGeo.dispose();
          obsidianMaterial.dispose();
          if (envTexture) envTexture.dispose();
          renderer?.dispose();
        };
      } catch {
        setWebglFailed(true);
      }
    };

    if (typeof IntersectionObserver !== 'undefined') {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            obs.disconnect();
            initScene();
          }
        },
        { rootMargin: '250px' }
      );
      obs.observe(container);
      return () => {
        disposed = true;
        obs.disconnect();
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
        cleanupFn?.();
      };
    }

    initScene();
    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      cleanupFn?.();
    };
  }, [reduced]);

  if (webglFailed) {
    return (
      <div
        data-testid="hero-3d-fallback"
        className="w-full h-full flex items-center justify-center perspective-[900px]"
      >
        <div
          className="w-56 h-40 sm:w-72 sm:h-52 flex items-center justify-center bg-black border-2 border-[#FFDD00]"
          style={{ transform: 'rotateY(-16deg) rotateX(10deg)' }}
        >
          <img
            src={publicUrl('/assets/aistudio/image_32cca798.png')}
            alt="MAKSAB 3D Mark"
            className="w-40 h-28 object-contain mix-blend-screen"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="hero-3d-canvas"
      className="w-full h-full min-h-[280px] sm:min-h-[380px] pointer-events-none"
      aria-label="Interactive 3D MAKSAB emblem"
    />
  );
};
