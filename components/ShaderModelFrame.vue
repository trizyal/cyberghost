<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue"
import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"

export interface ShaderInjection {
  uniforms?: Record<string, THREE.IUniform>
  fragmentCommon?: string
  fragmentEffect?: string
  cacheKey?: string
}

const props = withDefaults(
  defineProps<{
    src?: string
    label?: string
    aspect?: "landscape" | "portrait" | "square"
    accent?: "1" | "2" | "3" | "4" | 1 | 2 | 3 | 4
    shader?: ShaderInjection
    autoRotate?: boolean
  }>(),
  {
    aspect: "landscape",
    accent: "1",
    autoRotate: true,
  },
)

const aspectClasses = {
  landscape: "aspect-video w-full max-w-md",
  portrait: "aspect-[3/4] h-80",
  square: "aspect-square h-72",
}

const DEFAULT_FRAGMENT_COMMON = /* glsl */ `
  uniform float uTime;
  uniform vec3 uAccent;
`

const DEFAULT_FRAGMENT_EFFECT = /* glsl */ `
  float wave = 0.5 + 0.5 * sin(gl_FragCoord.y * 0.14 - uTime * 3.0);
  gl_FragColor.rgb = mix(
    gl_FragColor.rgb,
    gl_FragColor.rgb + uAccent * 0.25,
    wave * 0.35
  );
`

function resolveCssColor(cssExpr: string, fallback: string): THREE.Color {
  const probe = document.createElement("span")
  probe.style.color = cssExpr
  document.body.appendChild(probe)
  const computed = getComputedStyle(probe).color
  probe.remove()
  return new THREE.Color(computed || fallback)
}

const containerRef = ref<HTMLElement | null>(null)

let renderer: THREE.WebGLRenderer | null = null
let scene: THREE.Scene | null = null
let camera: THREE.PerspectiveCamera | null = null
let resizeObserver: ResizeObserver | null = null
let rafId: number | null = null
let loadedRoot: THREE.Object3D | null = null
let loadToken = 0

const sharedUniforms = {
  uTime: { value: 0 },
  uAccent: { value: new THREE.Color("#22d3ee") },
}

function syncAccentUniform() {
  if (!containerRef.value) return
  sharedUniforms.uAccent.value.copy(resolveCssColor("var(--accent)", "#22d3ee"))
}

function applyShaderToMaterial(mat: THREE.Material): THREE.Material {
  const cloned = mat.clone()
  const extraUniforms = props.shader?.uniforms ?? {}
  const fragCommon = props.shader?.fragmentCommon ?? DEFAULT_FRAGMENT_COMMON
  const fragEffect = props.shader?.fragmentEffect ?? DEFAULT_FRAGMENT_EFFECT
  const cacheKey = props.shader?.cacheKey ?? "slidev-glb-pbr-shader-v1"

  cloned.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = sharedUniforms.uTime
    shader.uniforms.uAccent = sharedUniforms.uAccent

    for (const [key, uniform] of Object.entries(extraUniforms)) {
      shader.uniforms[key] = uniform
    }

    if (fragCommon.trim()) {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <common>",
        `#include <common>\n${fragCommon}`,
      )
    }

    if (fragEffect.trim()) {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <dithering_fragment>",
        `${fragEffect}\n#include <dithering_fragment>`,
      )
    }
  }

  cloned.customProgramCacheKey = () => cacheKey
  cloned.needsUpdate = true
  return cloned
}

function applyShaderToHierarchy(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh
    if (!mesh.isMesh) return

    if (Array.isArray(mesh.material)) {
      mesh.material = mesh.material.map((m) => applyShaderToMaterial(m))
    } else if (mesh.material) {
      mesh.material = applyShaderToMaterial(mesh.material)
    }
  })
}

function disposeHierarchy(root: THREE.Object3D) {
  const disposedMaterials = new Set<THREE.Material>()

  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh
    if (!mesh.isMesh) return

    mesh.geometry?.dispose()

    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
    for (const m of mats) {
      if (m && !disposedMaterials.has(m)) {
        disposedMaterials.add(m)
        m.dispose()
      }
    }
  })
}

function frameModel(obj: THREE.Object3D, cam: THREE.PerspectiveCamera) {
  const box = new THREE.Box3().setFromObject(obj)
  if (box.isEmpty()) return

  const size = box.getSize(new THREE.Vector3())
  const center = box.getCenter(new THREE.Vector3())

  obj.position.sub(center)

  const maxDim = Math.max(size.x, size.y, size.z) || 1
  const fovRad = THREE.MathUtils.degToRad(cam.fov)
  const distance = (maxDim / 2 / Math.tan(fovRad / 2)) * 1.65

  cam.position.set(distance * 0.75, distance * 0.45, distance)
  cam.near = Math.max(0.01, distance / 100)
  cam.far = distance * 100
  cam.updateProjectionMatrix()
  cam.lookAt(0, 0, 0)
}

async function loadGlbModel(url: string) {
  if (!scene || !camera) return
  const token = ++loadToken

  if (loadedRoot) {
    scene.remove(loadedRoot)
    disposeHierarchy(loadedRoot)
    loadedRoot = null
  }

  syncAccentUniform()

  const loader = new GLTFLoader()
  const gltf = await loader.loadAsync(url)

  if (token !== loadToken || !scene || !camera) {
    disposeHierarchy(gltf.scene)
    return
  }

  const root = gltf.scene
  applyShaderToHierarchy(root)
  frameModel(root, camera)
  scene.add(root)
  loadedRoot = root
}

function updateViewportSize() {
  if (!containerRef.value || !renderer || !camera) return
  const { clientWidth: width, clientHeight: height } = containerRef.value
  if (width === 0 || height === 0) return

  camera.aspect = width / height
  camera.updateProjectionMatrix()
  renderer.setSize(width, height, false)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
}

onMounted(() => {
  const container = containerRef.value
  if (!container) return

  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000)

  // Lights so basecolor, normal, and metallic/roughness maps shade properly
  const hemiLight = new THREE.HemisphereLight(0xffffff, 0x334155, 1.35)
  hemiLight.position.set(0, 10, 0)
  scene.add(hemiLight)

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2)
  keyLight.position.set(5, 8, 6)
  scene.add(keyLight)

  const rimLight = new THREE.DirectionalLight(0xffffff, 0.85)
  rimLight.position.set(-6, -3, -5)
  scene.add(rimLight)

  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  })
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.0
  renderer.domElement.className = "h-full w-full block"
  container.appendChild(renderer.domElement)

  updateViewportSize()
  resizeObserver = new ResizeObserver(updateViewportSize)
  resizeObserver.observe(container)

  if (props.src) {
    loadGlbModel(props.src).catch((err) => {
      console.error("Failed to load GLB/GLTF model:", err)
    })
  }

  const clock = new THREE.Clock()
  const animate = () => {
    rafId = requestAnimationFrame(animate)
    const elapsed = clock.getElapsedTime()

    sharedUniforms.uTime.value = elapsed
    if (loadedRoot && props.autoRotate) {
      loadedRoot.rotation.y = elapsed * 0.6
    }
    if (renderer && scene && camera) {
      renderer.render(scene, camera)
    }
  }
  animate()
})

watch(
  () => props.src,
  (nextSrc) => {
    if (!scene || !camera) return
    if (nextSrc) {
      loadGlbModel(nextSrc).catch((err) => {
        console.error("Failed to load GLB/GLTF model:", err)
      })
    } else if (loadedRoot) {
      scene.remove(loadedRoot)
      disposeHierarchy(loadedRoot)
      loadedRoot = null
    }
  },
)

watch(
  () => props.accent,
  () => {
    syncAccentUniform()
  },
)

watch(
  () => props.shader,
  () => {
    if (!loadedRoot) return
    // Re-apply cleanly if shader injection options change
    const currentSrc = props.src
    if (currentSrc) {
      loadGlbModel(currentSrc).catch((err) => {
        console.error("Failed to reload model with updated shader:", err)
      })
    }
  },
  { deep: true },
)

onBeforeUnmount(() => {
  loadToken++
  if (rafId !== null) cancelAnimationFrame(rafId)
  resizeObserver?.disconnect()

  if (loadedRoot) {
    disposeHierarchy(loadedRoot)
    loadedRoot = null
  }

  renderer?.dispose()
  renderer?.domElement.remove()
  renderer = null
  scene = null
  camera = null
})
</script>

<template>
  <div
    :data-accent="String(props.accent)"
    class="deck-panel flex flex-col overflow-hidden shadow-2xl !p-2"
    :class="aspectClasses[props.aspect]"
  >
    <div
      class="relative flex-1 overflow-hidden bg-black/50 flex items-center justify-center"
    >
      <div v-show="src" ref="containerRef" class="h-full w-full" />
      <slot v-if="!src">
        <div class="p-4 text-center font-mono text-xs text-muted">
          [ Drop <code class="text-accent">.glb</code> in
          <code class="text-accent">public/</code> and pass
          <code class="text-accent">src="..."</code> ]
        </div>
      </slot>
    </div>
    <div
      v-if="label"
      class="mt-1.5 flex items-center justify-between px-1 font-mono text-[10px]"
    >
      <span class="text-accent">{{ label }}</span>
      <span class="text-muted opacity-60">VIEWPORT</span>
    </div>
  </div>
</template>
