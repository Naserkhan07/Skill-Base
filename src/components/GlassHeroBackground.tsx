import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeVertices, mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const MODEL_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260929_212926_92423081-b0e4-4f5a-b650-14af6c05c058.glb';

interface GlassHeroBackgroundProps {
  children?: React.ReactNode;
  headlineLines?: string[];
}

export const GlassHeroBackground: React.FC<GlassHeroBackgroundProps> = ({
  children,
  headlineLines = ['Skill Base', 'Learn by', 'doing']
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeDot, setActiveDot] = useState(1);

  // References to communicate with Three.js animation loop
  const spinTriggerRef = useRef<{ addAngle: (angle: number) => void }>({ addAngle: () => {} });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let animId: number;
    let isDisposed = false;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });
    renderer.setClearColor(0x000000, 1.0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 10);
    camera.lookAt(0, 0, 0);

    // Scene Graph: scene -> pivot -> spinner -> cubeMesh
    const pivot = new THREE.Group();
    const spinner = new THREE.Group();
    spinner.rotation.set(-0.42, 0.62, 0.18);
    pivot.add(spinner);
    scene.add(pivot);

    let cubeMesh: THREE.Mesh | null = null;

    // 4a. Offscreen 2D Canvas for Headline Refraction
    const bgCanvas = document.createElement('canvas');
    const bgCtx = bgCanvas.getContext('2d');
    const bgTexture = new THREE.CanvasTexture(bgCanvas);
    bgTexture.colorSpace = THREE.SRGBColorSpace;
    bgTexture.minFilter = THREE.LinearFilter;
    bgTexture.magFilter = THREE.LinearFilter;
    bgTexture.generateMipmaps = false;

    const bgScene = new THREE.Scene();
    const bgCamera = new THREE.Camera();
    const quadGeo = new THREE.PlaneGeometry(2, 2);
    const quadMat = new THREE.ShaderMaterial({
      uniforms: { uTex: { value: bgTexture } },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uTex;
        varying vec2 vUv;
        void main() {
          gl_FragColor = texture2D(uTex, vUv);
          #include <colorspace_fragment>
        }
      `,
      depthTest: false,
      depthWrite: false
    });
    const quad = new THREE.Mesh(quadGeo, quadMat);
    quad.frustumCulled = false;
    bgScene.add(quad);

    function drawHeadline(W: number, H: number, pixelRatio: number) {
      if (!bgCtx) return;
      const mobile = W < 768 || W / H < 1;
      bgCanvas.width = Math.round(W * pixelRatio);
      bgCanvas.height = Math.round(H * pixelRatio);

      bgCtx.fillStyle = '#000000';
      bgCtx.fillRect(0, 0, bgCanvas.width, bgCanvas.height);

      bgCtx.save();
      bgCtx.scale(pixelRatio, pixelRatio);

      let fs = Math.min(H * 0.21, W * (mobile ? 0.21 : 0.118));
      bgCtx.font = `800 ${fs}px Poppins, sans-serif`;

      const lines = headlineLines && headlineLines.length > 0 ? headlineLines : ['Skill Base', 'Learn by', 'doing'];
      const maxWAllowed = W * (mobile ? 0.9 : 0.5);

      let maxW = 0;
      for (const line of lines) {
        const m = bgCtx.measureText(line).width;
        if (m > maxW) maxW = m;
      }

      if (maxW > maxWAllowed && maxW > 0) {
        fs = fs * (maxWAllowed / maxW);
        bgCtx.font = `800 ${fs}px Poppins, sans-serif`;
      }

      bgCtx.fillStyle = '#ffffff';
      bgCtx.textAlign = 'center';
      bgCtx.textBaseline = 'alphabetic';

      const cx = W * (mobile ? 0.5 : 0.505);
      const cy = H * (mobile ? 0.45 : 0.468) - 80;
      const gap = fs * 1.07;
      const cap = fs * 0.7;
      const count = lines.length;

      for (let i = 0; i < count; i++) {
        const y = cy + cap / 2 + (i - (count - 1) / 2) * gap;
        bgCtx.fillText(lines[i], cx, y);
      }

      bgCtx.restore();
      bgTexture.needsUpdate = true;
    }

    // 4d. Glass Shader
    const glassVertexShader = `
      varying vec3 vNormal;
      varying vec3 vEye;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vec4 mvPos = viewMatrix * worldPos;
        gl_Position = projectionMatrix * mvPos;
        vNormal = normalize(normalMatrix * normal);
        vEye = normalize(mvPos.xyz);
      }
    `;

    const glassFragmentShader = `
      uniform sampler2D uTexture;
      uniform vec2 uResolution;
      uniform float uIorR;
      uniform float uIorY;
      uniform float uIorG;
      uniform float uIorC;
      uniform float uIorB;
      uniform float uIorP;
      uniform float uRefractPower;
      uniform float uChromatic;
      uniform float uSaturation;
      uniform float uShininess;
      uniform float uDiffuseness;
      uniform float uFresnelPower;
      uniform vec3 uLight;
      uniform float uBackside;

      varying vec3 vNormal;
      varying vec3 vEye;

      float calcSpecular(vec3 lightDir, float shininess, float diffuseness, vec3 n, vec3 eye) {
        vec3 lightVec = normalize(-lightDir);
        vec3 viewVec = -eye;
        vec3 hv = lightVec + viewVec;
        vec3 halfVec = length(hv) > 0.0001 ? normalize(hv) : vec3(0.0, 1.0, 0.0);
        return pow(max(dot(n, halfVec), 0.0), shininess) + max(0.0, dot(n, lightVec)) * diffuseness;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / uResolution;
        vec3 n = normalize(vNormal);
        if (uBackside > 0.5) n = -n;
        vec3 eye = normalize(vEye);

        const int LOOP = 16;
        vec3 color = vec3(0.0);

        for (int i = 0; i < LOOP; i++) {
          float slide = float(i) / float(LOOP) * 0.045;

          // R
          vec3 refrR = refract(eye, n, 1.0 / uIorR);
          vec4 texR = texture2D(uTexture, uv + refrR.xy * (uRefractPower + slide * 1.0) * uChromatic);
          float r = texR.x * 0.5;

          // Y
          vec3 refrY = refract(eye, n, 1.0 / uIorY);
          vec4 texY = texture2D(uTexture, uv + refrY.xy * (uRefractPower + slide * 1.0) * uChromatic);
          float y = (texR.x * 2.0 + texY.y * 2.0 - texY.z) / 6.0;

          // G
          vec3 refrG = refract(eye, n, 1.0 / uIorG);
          vec4 texG = texture2D(uTexture, uv + refrG.xy * (uRefractPower + slide * 2.0) * uChromatic);
          float g = texG.y * 0.5;

          // C
          vec3 refrC = refract(eye, n, 1.0 / uIorC);
          vec4 texC = texture2D(uTexture, uv + refrC.xy * (uRefractPower + slide * 2.5) * uChromatic);
          float c = (texC.y * 2.0 + texC.z * 2.0 - texC.x) / 6.0;

          // B
          vec3 refrB = refract(eye, n, 1.0 / uIorB);
          vec4 texB = texture2D(uTexture, uv + refrB.xy * (uRefractPower + slide * 3.0) * uChromatic);
          float b = texB.z * 0.5;

          // P
          vec3 refrP = refract(eye, n, 1.0 / uIorP);
          vec4 texP = texture2D(uTexture, uv + refrP.xy * (uRefractPower + slide * 1.0) * uChromatic);
          float p = (texP.z * 2.0 + texP.x * 2.0 - texP.y) / 6.0;

          float R = r + (2.0 * p + 2.0 * y - c) / 3.0;
          float G = g + (2.0 * y + 2.0 * c - p) / 3.0;
          float B = b + (2.0 * c + 2.0 * p - y) / 3.0;

          color += vec3(R, G, B);
        }

        color /= float(LOOP);

        // Saturation
        float luma = dot(color, vec3(0.2125, 0.7154, 0.0721));
        color = mix(vec3(luma), color, uSaturation);

        // Specular
        float s1 = calcSpecular(uLight, uShininess, uDiffuseness, n, eye);
        float s2 = calcSpecular(vec3(1.0, 1.0, -1.0), uShininess * 0.6, uDiffuseness * 0.5, n, eye);
        float spec = s1 + 0.6 * s2;
        color += spec * (uBackside > 0.5 ? 0.35 : 1.0);

        // Fresnel
        float f = pow(clamp(1.0 + dot(eye, n), 0.0, 1.0), uFresnelPower);
        color = mix(color, vec3(1.0), f * (uBackside > 0.5 ? 0.25 : 0.55));

        color += vec3(0.004, 0.005, 0.007);
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }
    `;

    // 4e. Render Targets
    const drawSize = new THREE.Vector2();
    renderer.getDrawingBufferSize(drawSize);

    const rtBack = new THREE.WebGLRenderTarget(drawSize.x || 1, drawSize.y || 1, {
      type: THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter
    });
    const rtFront = new THREE.WebGLRenderTarget(drawSize.x || 1, drawSize.y || 1, {
      type: THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter
    });

    const createUniforms = (backside: number, refractPower: number) => ({
      uTexture: { value: null },
      uResolution: { value: new THREE.Vector2(drawSize.x || 1, drawSize.y || 1) },
      uIorR: { value: 1.15 },
      uIorY: { value: 1.16 },
      uIorG: { value: 1.18 },
      uIorC: { value: 1.22 },
      uIorB: { value: 1.22 },
      uIorP: { value: 1.22 },
      uRefractPower: { value: refractPower },
      uChromatic: { value: 0.5 },
      uSaturation: { value: 1.08 },
      uShininess: { value: 90.0 },
      uDiffuseness: { value: 0.02 },
      uFresnelPower: { value: 5.0 },
      uLight: { value: new THREE.Vector3(-1, 1, 1) },
      uBackside: { value: backside }
    });

    const backMat = new THREE.ShaderMaterial({
      uniforms: createUniforms(1.0, 0.22),
      vertexShader: glassVertexShader,
      fragmentShader: glassFragmentShader,
      side: THREE.BackSide
    });
    backMat.uniforms.uTexture.value = rtBack.texture;

    const frontMat = new THREE.ShaderMaterial({
      uniforms: createUniforms(0.0, 0.30),
      vertexShader: glassVertexShader,
      fragmentShader: glassFragmentShader,
      side: THREE.FrontSide
    });
    frontMat.uniforms.uTexture.value = rtFront.texture;

    // Cube Setup
    function setupCube(geo: THREE.BufferGeometry) {
      if (isDisposed) return;
      geo.computeBoundingBox();
      const bbox = geo.boundingBox;
      if (bbox) {
        const center = new THREE.Vector3();
        bbox.getCenter(center);
        geo.translate(-center.x, -center.y, -center.z);

        const size = new THREE.Vector3();
        bbox.getSize(size);
        const maxDim = Math.max(size.x, size.y, size.z);
        if (maxDim > 0) {
          geo.scale(1 / maxDim, 1 / maxDim, 1 / maxDim);
        }
      }
      geo.computeVertexNormals();

      cubeMesh = new THREE.Mesh(geo, frontMat);
      spinner.add(cubeMesh);
      setIsLoaded(true);
    }

    // Load Model
    const gltfLoader = new GLTFLoader();
    gltfLoader.load(
      MODEL_URL,
      (gltf) => {
        try {
          const geometries: THREE.BufferGeometry[] = [];
          gltf.scene.updateMatrixWorld(true);
          gltf.scene.traverse((child) => {
            if ((child as THREE.Mesh).isMesh && (child as THREE.Mesh).geometry) {
              const mesh = child as THREE.Mesh;
              let g = mesh.geometry.clone();
              if (g.attributes.uv) g.deleteAttribute('uv');
              if (g.attributes.color) g.deleteAttribute('color');
              if (g.attributes.tangent) g.deleteAttribute('tangent');
              g = mergeVertices(g, 1e-4);
              g.computeVertexNormals();
              g.applyMatrix4(mesh.matrixWorld);
              geometries.push(g);
            }
          });
          let merged: THREE.BufferGeometry | null = null;
          if (geometries.length === 1) {
            merged = geometries[0];
          } else if (geometries.length > 1) {
            merged = mergeGeometries(geometries);
          }
          if (!merged) {
            merged = new RoundedBoxGeometry(1, 1, 1, 8, 0.12);
          }
          setupCube(merged);
        } catch {
          setupCube(new RoundedBoxGeometry(1, 1, 1, 8, 0.12));
        }
      },
      undefined,
      () => {
        setupCube(new RoundedBoxGeometry(1, 1, 1, 8, 0.12));
      }
    );

    // Layout
    function layout() {
      if (!container || !canvas || isDisposed) return;
      const W = container.clientWidth || window.innerWidth;
      const H = container.clientHeight || window.innerHeight;
      const currentDpr = Math.min(window.devicePixelRatio || 1, 2);

      renderer.setSize(W, H);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();

      renderer.getDrawingBufferSize(drawSize);
      rtBack.setSize(drawSize.x, drawSize.y);
      rtFront.setSize(drawSize.x, drawSize.y);

      frontMat.uniforms.uResolution.value.copy(drawSize);
      backMat.uniforms.uResolution.value.copy(drawSize);

      drawHeadline(W, H, currentDpr);

      const mobile = W < 768 || W / H < 1;
      const fovRad = THREE.MathUtils.degToRad(30);
      const visH = 2 * Math.tan(fovRad / 2) * 10;
      const visW = visH * camera.aspect;

      const sx = mobile ? 0.5 : 0.517;
      const sy = mobile ? 0.45 : 0.488;
      const upwardShiftWorld = (80 / H) * visH;
      pivot.position.set((sx - 0.5) * visW, (0.5 - sy) * visH + upwardShiftWorld, 0);

      const px = Math.min(H * 0.44, W * (mobile ? 0.45 : 0.29));
      const s = (px / H) * visH;
      pivot.scale.set(s, s, s);
    }

    layout();
    window.addEventListener('resize', layout);

    // 5. Interaction & Physics
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let lastPointerTime = 0;
    let velX = 0;
    let velY = 0;
    let targetSpinY = 0;
    let timeSinceRelease = 1.6;

    spinTriggerRef.current = {
      addAngle: (angle: number) => {
        targetSpinY += angle;
        velX = 0;
        velY = 0;
        timeSinceRelease = 0;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      canvas.classList.add('cursor-grabbing');
      canvas.setPointerCapture(e.pointerId);
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      lastPointerTime = performance.now();
      velX = 0;
      velY = 0;
      targetSpinY = 0;
      timeSinceRelease = -1;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dxPx = e.clientX - lastPointerX;
      const dyPx = e.clientY - lastPointerY;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;

      const now = performance.now();
      const dtMove = Math.max(0.001, (now - lastPointerTime) / 1000);
      lastPointerTime = now;

      const dx = dxPx * 0.008;
      const dy = dyPx * 0.008;

      const qY = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), dx);
      const qX = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), dy);
      spinner.quaternion.premultiply(qY);
      spinner.quaternion.premultiply(qX);

      const frameFactor = dtMove * 60;
      const curVelX = dx / Math.max(frameFactor, 0.2);
      const curVelY = dy / Math.max(frameFactor, 0.2);
      velX = velX * 0.3 + curVelX * 0.7;
      velY = velY * 0.3 + curVelY * 0.7;
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      canvas.classList.remove('cursor-grabbing');
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {}
      timeSinceRelease = 0;
      if (performance.now() - lastPointerTime > 100) {
        velX = 0;
        velY = 0;
      }
    };

    canvas.addEventListener('pointerdown', handlePointerDown);
    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerup', handlePointerUp);
    canvas.addEventListener('pointercancel', handlePointerUp);

    // Animation Loop
    const clock = new THREE.Clock();

    function tick() {
      if (isDisposed) return;
      animId = requestAnimationFrame(tick);

      const dt = Math.min(clock.getDelta(), 0.05);
      const factor60 = dt * 60;

      // Smooth Spin from buttons
      if (Math.abs(targetSpinY) > 0.0005) {
        const step = targetSpinY * Math.min(1.0, 0.09 * factor60);
        const qStep = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), step);
        spinner.quaternion.premultiply(qStep);
        targetSpinY -= step;
      } else if (targetSpinY !== 0) {
        const qStep = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), targetSpinY);
        spinner.quaternion.premultiply(qStep);
        targetSpinY = 0;
      }

      if (!isDragging) {
        // Inertia
        if (Math.abs(velX) > 0.00001 || Math.abs(velY) > 0.00001) {
          const qY = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), velX * factor60);
          const qX = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), velY * factor60);
          spinner.quaternion.premultiply(qY);
          spinner.quaternion.premultiply(qX);

          const damping = Math.pow(0.94, factor60);
          velX *= damping;
          velY *= damping;
          if (Math.hypot(velX, velY) < 0.00001) {
            velX = 0;
            velY = 0;
          }
        }

        // Idle drift
        if (timeSinceRelease >= 0) {
          timeSinceRelease += dt;
          if (timeSinceRelease > 0.6) {
            const idleBlend = Math.min(1.0, (timeSinceRelease - 0.6) / 1.0);
            const idleY = 0.0035 * factor60 * idleBlend;
            const idleX = 0.0012 * factor60 * idleBlend;
            const qY = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), idleY);
            const qX = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), idleX);
            spinner.quaternion.premultiply(qY);
            spinner.quaternion.premultiply(qX);
          }
        }
      }

      // Render Passes
      renderer.setRenderTarget(rtBack);
      renderer.render(bgScene, bgCamera);

      renderer.setRenderTarget(rtFront);
      renderer.render(bgScene, bgCamera);
      if (cubeMesh) {
        renderer.autoClear = false;
        cubeMesh.material = backMat;
        renderer.render(scene, camera);
        renderer.autoClear = true;
      }

      renderer.setRenderTarget(null);
      renderer.render(bgScene, bgCamera);
      if (cubeMesh) {
        renderer.autoClear = false;
        renderer.clearDepth();
        cubeMesh.material = frontMat;
        renderer.render(scene, camera);
        renderer.autoClear = true;
      }
    }

    animId = requestAnimationFrame(tick);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', layout);
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerup', handlePointerUp);
      canvas.removeEventListener('pointercancel', handlePointerUp);
      renderer.dispose();
      rtBack.dispose();
      rtFront.dispose();
      bgTexture.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-[580px] md:min-h-[720px] overflow-hidden bg-black select-none"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Three.js Refraction Canvas */}
      <canvas
        ref={canvasRef}
        id="scene"
        aria-label="Rotatable glass cube. Drag to rotate."
        className="absolute inset-0 w-full h-full block cursor-grab touch-none z-0"
      />

      {/* UI Overlay */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <h1 className="sr-only">SkillBase — Learn by doing</h1>

        {/* Pagination Dots (vertical, right edge) */}
        <nav
          className="absolute flex flex-col gap-[33px] z-20"
          style={{
            right: 'calc(clamp(20px, 6.95vw, 120px) - 7px)',
            top: '49.4%',
            transform: 'translateY(-50%)'
          }}
          aria-label="Pagination"
        >
          {[0, 1, 2].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveDot(idx)}
              className={`w-[14px] h-[14px] rounded-full border-2 border-white pointer-events-auto transition-colors duration-250 ${
                activeDot === idx ? 'bg-transparent' : 'bg-white'
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </nav>

        {/* Watermark (bottom-right edge) */}
        <div
          className="absolute z-20 flex items-center justify-end pointer-events-none"
          style={{
            right: '-1vw',
            top: '88.7%',
            transform: 'translateY(-50%)'
          }}
        >
          <span
            className="flex-none font-normal leading-none tracking-[-0.02em] select-none text-transparent transform translate-y-[6%]"
            style={{
              fontSize: 'clamp(140px, 19.8vw, 360px)',
              WebkitTextStroke: '1.5px rgba(255,255,255,0.9)'
            }}
            aria-hidden="true"
          >
            07
          </span>
        </div>

        {/* Loader status */}
        <div
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xs tracking-[0.2em] uppercase text-white/60 transition-opacity duration-600 pointer-events-none z-30 ${
            isLoaded ? 'opacity-0' : 'opacity-60'
          }`}
        >
          Loading 3D glass cuboid...
        </div>

        {/* Embedded Project Content (SkillBase Search & Content) */}
        {children && (
          <div className="relative z-30 pointer-events-none w-full h-full flex flex-col justify-end items-center pb-24 md:pb-28 px-4">
            <div className="pointer-events-auto max-w-4xl mx-auto text-center w-full">
              {children}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default GlassHeroBackground;
