<script setup lang="ts">
import { handleBackground, useNav } from '@slidev/client'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({
  background: {
    type: String,
    default: undefined,
  },
})

const style = computed(() => handleBackground(props.background, true))

type Point3 = readonly [x: number, y: number, z: number]

interface ProjectedFace {
  index: number
  points: string
  /** 0 when edge-on or facing away, 1 when facing the viewer head-on. */
  facing: number
  depth: number
}

const PENTAGON: ReadonlyArray<readonly [number, number]> = [[70, 32], [139, 44], [149.5, 112], [87, 143], [38, 94]]
const HALF_DEPTH = 40
const PERIOD_SECONDS = 26
const INITIAL_ANGLE = 0.9
const CAMERA_DISTANCE = 620
const TILT_X = 0.32
const TILT_Z = 0.12

/** Extrudes the pentagon into a prism: front cap, back cap, then one quad per edge. */
function extrude(outline: ReadonlyArray<readonly [number, number]>): Point3[][] {
  const cx = outline.reduce((sum, [x]) => sum + x, 0) / outline.length
  const cy = outline.reduce((sum, [, y]) => sum + y, 0) / outline.length
  const centered = outline.map(([x, y]) => [x - cx, y - cy] as const)
  const sides = centered.map(([x, y], i) => {
    const [nx, ny] = centered[(i + 1) % centered.length]
    return [[x, y, -HALF_DEPTH], [nx, ny, -HALF_DEPTH], [nx, ny, HALF_DEPTH], [x, y, HALF_DEPTH]] as Point3[]
  })
  return [
    centered.map(([x, y]) => [x, y, -HALF_DEPTH] as Point3),
    centered.map(([x, y]) => [x, y, HALF_DEPTH] as Point3),
    ...sides,
  ]
}

/** Spins about Y by `angle`, then applies a fixed tilt about X and Z so the caps stay visible. */
function rotate([x, y, z]: Point3, angle: number): Point3 {
  const ry = [x * Math.cos(angle) + z * Math.sin(angle), y, -x * Math.sin(angle) + z * Math.cos(angle)]
  const rx = [ry[0], ry[1] * Math.cos(TILT_X) + ry[2] * Math.sin(TILT_X), -ry[1] * Math.sin(TILT_X) + ry[2] * Math.cos(TILT_X)]
  return [rx[0] * Math.cos(TILT_Z) - rx[1] * Math.sin(TILT_Z), rx[0] * Math.sin(TILT_Z) + rx[1] * Math.cos(TILT_Z), rx[2]]
}

/** Outward unit-length normal Z component via Newell's method, used for face shading. */
function facingOf(face: Point3[]): { facing: number, depth: number } {
  let nx = 0
  let ny = 0
  let nz = 0
  let cx = 0
  let cy = 0
  let cz = 0
  face.forEach(([x, y, z], i) => {
    const [x2, y2, z2] = face[(i + 1) % face.length]
    nx += (y - y2) * (z + z2)
    ny += (z - z2) * (x + x2)
    nz += (x - x2) * (y + y2)
    cx += x / face.length
    cy += y / face.length
    cz += z / face.length
  })
  const outward = nx * cx + ny * cy + nz * cz < 0 ? -1 : 1
  return { facing: Math.max(0, (-nz * outward) / (Math.hypot(nx, ny, nz) || 1)), depth: cz }
}

function project(faces: Point3[][], angle: number): ProjectedFace[] {
  return faces
    .map((face, index) => {
      const rotated = face.map(point => rotate(point, angle))
      const points = rotated
        .map(([x, y, z]) => {
          const scale = CAMERA_DISTANCE / (CAMERA_DISTANCE + z)
          return `${(x * scale).toFixed(2)},${(y * scale).toFixed(2)}`
        })
        .join(' ')
      return { index, points, ...facingOf(rotated) }
    })
    .sort((a, b) => b.depth - a.depth)
}

const prism = extrude(PENTAGON)
const elapsedMs = ref(0)
const faces = computed(() => project(prism, INITIAL_ANGLE + (elapsedMs.value / 1000 / PERIOD_SECONDS) * Math.PI * 2))

const { isPrintMode } = useNav()
const bloom = ref<HTMLElement>()
let frame = 0
let lastTimestamp: number | undefined
let visible = false
let observer: IntersectionObserver | undefined
const reducedMotion = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : undefined

function tick(timestamp: number) {
  if (lastTimestamp !== undefined)
    elapsedMs.value += timestamp - lastTimestamp
  lastTimestamp = timestamp
  frame = requestAnimationFrame(tick)
}

/**
 * Runs the spin only while the cover is on screen, the tab is visible, and motion is allowed.
 * Exports always render the starting pose so PDFs and screenshots are reproducible.
 */
function syncAnimation() {
  cancelAnimationFrame(frame)
  lastTimestamp = undefined
  if (visible && document.visibilityState === 'visible' && !reducedMotion?.matches && !isPrintMode.value)
    frame = requestAnimationFrame(tick)
}

onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    syncAnimation()
  })
  if (bloom.value)
    observer.observe(bloom.value)
  document.addEventListener('visibilitychange', syncAnimation)
  reducedMotion?.addEventListener('change', syncAnimation)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  observer?.disconnect()
  document.removeEventListener('visibilitychange', syncAnimation)
  reducedMotion?.removeEventListener('change', syncAnimation)
})
</script>

<template>
  <div class="slidev-layout cover relative overflow-hidden" :style="style">
    <div class="cover-spotlight absolute inset-0" />
    <div ref="bloom" aria-hidden="true" class="cover-bloom absolute inset-0 overflow-hidden" :class="{ 'cover-bloom-still': isPrintMode }">
      <div class="cover-bloom-glow absolute bottom-[-9rem] right-[-2rem] h-[20rem] w-[32rem] rounded-full" />
      <svg viewBox="-90 -90 180 180" class="absolute bottom-[-6rem] right-[1rem] w-[21rem]">
        <polygon
          v-for="face in faces"
          :key="face.index"
          :points="face.points"
          :fill="`rgba(255,255,255,${(0.14 + 0.3 * face.facing).toFixed(3)})`"
          stroke="rgba(255,255,255,0.6)"
          stroke-width="1"
          stroke-linejoin="round"
          vector-effect="non-scaling-stroke"
        />
      </svg>
    </div>
    <div class="bg-brand-stripes absolute right-0 top-0 h-full w-16" />
    <div class="my-auto w-full">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.cover-spotlight {
  pointer-events: none;
  background: radial-gradient(
    60% 55% at 30% 40%,
    color-mix(in srgb, var(--brand-blue) 20%, transparent) 0%,
    transparent 70%
  );
}

.cover-bloom {
  pointer-events: none;
  animation: cover-bloom 1.1s ease-out 0.55s both;
}

.cover-bloom-glow {
  opacity: 0.45;
  filter: blur(56px);
  background-image: linear-gradient(85deg, var(--brand-blue) 0%, var(--brand-yellow) 45%, var(--brand-red) 100%);
}

@keyframes cover-bloom {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.cover-bloom-still {
  animation: none;
}

@media (prefers-reduced-motion: reduce) {
  .cover-bloom {
    animation: none;
  }
}

.slidev-layout {
  @apply h-full grid;

  :deep(h1) {
    @apply text-6xl leading-20;
  }
}
</style>
