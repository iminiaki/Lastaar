"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/** What the hero timeline drives: GSAP tweens these numbers and the tunnel draws them. */
export type TunnelState = {
  /** 1 is the resting view. Higher values fly the camera past the layers until only the open centre is left. */
  zoom: number
  /** Extra turn of the whole tunnel, in radians. */
  turn: number
  /** How far the layers have travelled towards the viewer, in layers. */
  travel: number
  /** Where the viewer looks, -1 to 1 on each axis. */
  x: number
  y: number
}

export const TUNNEL_START: TunnelState = { zoom: 5, turn: -0.9, travel: 0, x: 0, y: 0 }

const VERTEX = `attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`

/**
 * A tunnel of paper layers, each with a hole cut in the hexagon of the Lastaar logo. Every layer is
 * bigger, closer and more saturated than the one behind it, throws a soft shadow on it, and slides
 * further when the pointer moves. The deepest one has the colour of the page, so text stays readable there.
 */
const FRAGMENT = `
precision highp float;
uniform vec2 uSize;
uniform vec3 uBg;
uniform float uDark, uZoom, uTurn, uTravel;
uniform vec2 uLook;

const int LAYERS = 11;
const float STEP = 1.24;

float hexagon(vec2 p, float r, float round) {
  const vec3 k = vec3(-0.866025, 0.5, 0.57735);
  p = abs(p);
  r -= round;
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y) - round;
}

vec3 ramp(float u) {
  // Light mode is the dark one with its blacks turned white: white centre, then the same indigo, purple and magenta.
  vec3 light = mix(uBg, vec3(0.945, 0.930, 1.000), smoothstep(0.26, 0.50, u));
  light = mix(light, vec3(0.800, 0.760, 0.985), smoothstep(0.48, 0.60, u));
  light = mix(light, vec3(0.250, 0.170, 0.700), smoothstep(0.60, 0.68, u));
  light = mix(light, vec3(0.350, 0.040, 0.540), smoothstep(0.67, 0.74, u));
  light = mix(light, vec3(0.660, 0.000, 0.610), smoothstep(0.73, 0.82, u));
  light = mix(light, vec3(0.860, 0.200, 0.780), smoothstep(0.84, 0.98, u));
  vec3 dark = mix(uBg, vec3(0.062, 0.050, 0.125), smoothstep(0.22, 0.46, u));
  dark = mix(dark, vec3(0.118, 0.090, 0.360), smoothstep(0.44, 0.62, u));
  dark = mix(dark, vec3(0.330, 0.040, 0.480), smoothstep(0.60, 0.74, u));
  dark = mix(dark, vec3(0.639, 0.000, 0.596), smoothstep(0.73, 0.86, u));
  dark = mix(dark, vec3(0.860, 0.200, 0.780), smoothstep(0.86, 1.00, u));
  return mix(light, dark, uDark);
}

void main() {
  float aspect = uSize.x / uSize.y;
  vec2 p = (gl_FragCoord.xy - 0.5 * uSize) / uSize.y;
  // Wide screens get a wider opening, tall ones a taller one, so the copy always fits inside.
  vec2 fit = aspect > 1.0 ? vec2(max(1.0, aspect * 0.64), 1.0) : vec2(max(aspect * 1.12, 0.5), 1.0);
  p /= fit;
  float base = aspect > 1.0 ? 0.0 : 0.5236;
  float px = 1.0 / uSize.y;

  vec3 col = uBg;
  float t = fract(uTravel);
  for (int i = 0; i < LAYERS; i++) {
    float u = (float(i) + t) / float(LAYERS);
    float r = 0.122 * pow(STEP, float(i) + t) * uZoom;
    vec2 q = p - uLook * 0.11 * u * u * uZoom;
    float a = base + uTurn + (u - 0.72) * 1.15;
    float c = cos(a), s = sin(a);
    q = mat2(c, -s, s, c) * q;
    float d = hexagon(q, r, r * 0.16);

    float near = smoothstep(0.34, 0.80, u);
    // Shadow that this layer throws into its hole.
    float depth = r * 0.16;
    float inside = max(-d, 0.0);
    float shade = exp(-inside / depth) * 0.62 + exp(-inside / (depth * 0.22)) * 0.38;
    vec3 tint = mix(vec3(0.27, 0.14, 0.72), vec3(0.0, 0.0, 0.015), uDark);
    col = mix(col, tint, shade * near * mix(0.50, 0.80, uDark));

    // The face of the layer, lit from the upper left, with the neon rim of the logo on its cut edge.
    vec3 face = ramp(u);
    float light = dot(normalize(p + 1e-4), normalize(vec2(-0.5, 0.85)));
    face *= 1.0 + 0.10 * light * near;
    vec3 neon = mix(vec3(0.27, 0.20, 1.0), vec3(1.0, 0.22, 0.56), smoothstep(-0.7, 0.7, dot(normalize(p + 1e-4), normalize(vec2(0.6, 0.8)))));
    float rim = exp(-max(d, 0.0) / (r * 0.010 + px));
    float glow = exp(-max(d, 0.0) / (r * 0.075));
    face = mix(face, mix(mix(vec3(1.0), neon, 0.35), neon, uDark), rim * near * 0.75);
    face += neon * glow * near * mix(0.10, 0.22, uDark);
    col = mix(col, face, smoothstep(-px, px, d));
  }
  // A little noise hides colour banding. The open centre stays exactly the page colour.
  float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  gl_FragColor = vec4(col + (n - 0.5) / 160.0 * min(1.0, distance(col, uBg) * 12.0), 1.0);
}`

/** Any CSS colour as 0..1 RGB. */
function readBackground(): [number, number, number] {
  const c = document.createElement("canvas")
  c.width = c.height = 1
  const ctx = c.getContext("2d", { willReadFrequently: true })
  if (!ctx) return [1, 1, 1]
  ctx.fillStyle = getComputedStyle(document.body).backgroundColor
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  return [r / 255, g / 255, b / 255]
}

function compile(gl: WebGLRenderingContext) {
  const program = gl.createProgram()
  if (!program) return null
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

const HEX = "M50 3 88 25Q91 27 91 31V69Q91 73 88 75L50 97 12 75Q9 73 9 69V31Q9 27 12 25Z"

/** The same idea as plain SVG, for browsers without WebGL or JavaScript. */
export function TunnelStill({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" className={className}>
      {[1.1, 1.32, 1.58, 1.9].map((s, i) => (
        <path
          key={s}
          fillRule="evenodd"
          fill={i > 1 ? "#1e1b6b" : "#a30098"}
          fillOpacity={0.16 + i * 0.16}
          transform={`translate(80 50) rotate(${90 + i * 9}) scale(${s}) translate(-50 -50)`}
          d={`M-200-200H300V300H-200Z${HEX}`}
        />
      ))}
    </svg>
  )
}

export function HeroTunnel({ state, still, className }: { state: TunnelState; still: boolean; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance" })
    const program = gl && compile(gl)
    if (!gl || !program) {
      setFailed(true)
      return
    }
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const corner = gl.getAttribLocation(program, "p")
    gl.enableVertexAttribArray(corner)
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0)
    const at = (name: string) => gl.getUniformLocation(program, name)
    const u = { size: at("uSize"), bg: at("uBg"), dark: at("uDark"), zoom: at("uZoom"), turn: at("uTurn"), travel: at("uTravel"), look: at("uLook") }

    let frame = 0
    let visible = true
    let quality = Math.min(window.devicePixelRatio || 1, 1.5)
    let last = 0
    let slow = 0

    const draw = () => {
      // Without motion nothing moves the layers in, so draw them already in place.
      gl.uniform1f(u.zoom, still ? 1 : state.zoom)
      gl.uniform1f(u.turn, still ? 0 : state.turn)
      gl.uniform1f(u.travel, state.travel)
      gl.uniform2f(u.look, state.x, state.y)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const resize = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * quality))
      const h = Math.max(1, Math.round(canvas.clientHeight * quality))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, w, h)
      gl.uniform2f(u.size, w, h)
      draw()
    }
    const paint = () => {
      gl.uniform3f(u.bg, ...readBackground())
      gl.uniform1f(u.dark, document.documentElement.classList.contains("dark") ? 1 : 0)
      draw()
    }
    const loop = (now: number) => {
      // Slow graphics chip: draw fewer pixels instead of dropping frames.
      const gap = now - last
      last = now
      slow = gap > 26 && gap < 400 ? slow + 1 : Math.max(0, slow - 1)
      if (slow > 24 && quality > 0.6) {
        slow = 0
        quality *= 0.75
        resize()
      } else draw()
      frame = requestAnimationFrame(loop)
    }
    const run = () => {
      cancelAnimationFrame(frame)
      if (still || !visible || document.hidden) return
      last = performance.now()
      frame = requestAnimationFrame(loop)
    }

    resize()
    paint()
    run()
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      run()
    })
    seen.observe(canvas)
    const sized = new ResizeObserver(resize)
    sized.observe(canvas)
    const themed = new MutationObserver(paint)
    themed.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    const lost = (e: Event) => {
      e.preventDefault()
      cancelAnimationFrame(frame)
      setFailed(true)
    }
    canvas.addEventListener("webglcontextlost", lost)
    document.addEventListener("visibilitychange", run)
    return () => {
      cancelAnimationFrame(frame)
      seen.disconnect()
      sized.disconnect()
      themed.disconnect()
      canvas.removeEventListener("webglcontextlost", lost)
      document.removeEventListener("visibilitychange", run)
    }
  }, [state, still])

  if (failed) return <TunnelStill className={className} />
  return (
    <>
      <canvas ref={ref} aria-hidden className={cn("block", className)} />
      <noscript>
        <TunnelStill className={className} />
      </noscript>
    </>
  )
}
