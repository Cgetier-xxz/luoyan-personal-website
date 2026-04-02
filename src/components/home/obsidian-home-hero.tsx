"use client";

import { useEffect, useRef, useState } from "react";

import { Navbar } from "@/components/layout/navbar";

type TrailParticle = {
  age: number;
  life: number;
  size: number;
  vx: number;
  vy: number;
  x: number;
  y: number;
};

type AmbientSnowParticle = {
  alpha: number;
  driftX: number;
  size: number;
  speedY: number;
  x: number;
  y: number;
};

const HOME_COPY_LEAD = "Hi, this is ";
const HOME_COPY_NAME = "Luoooyan";
const HOME_COPY_TAIL =
  ", exploring how to create a more human touch through creativity and technology.";
const HOME_COPY = `${HOME_COPY_LEAD}${HOME_COPY_NAME}${HOME_COPY_TAIL}`;

const vertexShaderSource = `
attribute vec2 a_position;
varying vec2 vUv;

void main() {
  vUv = (a_position + 1.0) * 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const fragmentShaderSource = `
precision highp float;

varying vec2 vUv;

uniform float u_time;
uniform float u_progress;
uniform vec2 u_resolution;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

float snoise(vec2 v) {
  const vec4 C = vec4(
    0.211324865405187,
    0.366025403784439,
   -0.577350269189626,
    0.024390243902439
  );

  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = x0.x > x0.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(
    permute(i.y + vec3(0.0, i1.y, 1.0)) +
    i.x + vec3(0.0, i1.x, 1.0)
  );

  vec3 m = max(
    0.5 - vec3(
      dot(x0, x0),
      dot(x12.xy, x12.xy),
      dot(x12.zw, x12.zw)
    ),
    0.0
  );
  m = m * m;
  m = m * m;

  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);

  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  float frequency = 1.0;

  for (int i = 0; i < 5; i++) {
    value += amplitude * snoise(p * frequency);
    p *= mat2(1.6, -1.2, 1.2, 1.6);
    amplitude *= 0.5;
    frequency *= 2.0;
  }

  return value;
}

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

void main() {
  vec2 uv = vUv;
  vec2 p = uv;
  p.x *= u_resolution.x / u_resolution.y;

  float time = u_time * 0.22;

  vec2 q = vec2(0.0);
  q.x = fbm(p + vec2(time * 0.24, time * 0.05));
  q.y = fbm(p + vec2(1.7 - time * 0.11, 3.1 + time * 0.03));

  vec2 r = vec2(0.0);
  r.x = fbm(p + q * 1.55 + vec2(time * 0.36, -time * 0.04));
  r.y = fbm(p + q * 1.55 + vec2(8.326 - time * 0.18, 2.825));

  float flow = fbm(p + 3.1 * r);
  float front = mix(1.22, -0.22, u_progress);
  float directionalBias = (1.0 - uv.x) * 0.14;
  float edgeNoise = flow * 0.18 + (r.x * 0.11) + directionalBias;
  float shiftedX = uv.x + edgeNoise;

  float curtain = 1.0 - smoothstep(front - 0.1, front + 0.075, shiftedX);
  float edge = 1.0 - abs(smoothstep(front - 0.018, front + 0.018, shiftedX) - 0.5) * 2.0;
  edge = pow(max(edge, 0.0), 1.6);

  float dust = smoothstep(0.22, 1.0, fbm(p * 8.8 + vec2(time * 1.15, -time * 0.28)) + 0.34);
  float grain = random(uv * (u_resolution.xy * 0.14 + time * 40.0));
  float stream = smoothstep(0.7, 1.0, fbm(vec2(uv.x * 16.0 - time * 2.7, uv.y * 6.6 + time * 0.55)));
  stream *= smoothstep(front + 0.2, front - 0.05, shiftedX);
  float flutter = smoothstep(0.68, 1.0, fbm(vec2(uv.x * 26.0 - time * 4.2, uv.y * 10.0 + time * 0.7)));
  flutter *= smoothstep(front + 0.08, front - 0.02, shiftedX);

  float alpha = curtain * (0.86 + dust * 0.2);
  alpha += edge * 0.22;
  alpha += stream * 0.18;
  alpha += flutter * 0.08;
  alpha += grain * curtain * 0.06;
  alpha = clamp(alpha, 0.0, 1.0);

  vec3 snow = vec3(0.92, 0.93, 0.95);
  vec3 coolEdge = vec3(0.97, 0.98, 1.0);
  vec3 color = mix(snow, coolEdge, edge * 0.54 + stream * 0.3 + flutter * 0.18);

  gl_FragColor = vec4(color, alpha);
}
`;

const SWEEP_SEQUENCE = [
  { time: 120, target: 0.1 },
  { time: 480, target: 0.22 },
  { time: 920, target: 0.44 },
  { time: 1380, target: 0.66 },
  { time: 1940, target: 0.9 },
  { time: 2480, target: 1.0 },
];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function easeInOutCubic(value: number) {
  return value < 0.5
    ? 4 * value * value * value
    : 1 - Math.pow(-2 * value + 2, 3) / 2;
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
) {
  const shader = gl.createShader(type);

  if (!shader) {
    return null;
  }

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }

  return shader;
}

export function ObsidianHomeHero() {
  const glCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const trailCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const typingTimeoutRef = useRef<number | null>(null);
  const [revealProgress, setRevealProgress] = useState(0);
  const [typingStarted, setTypingStarted] = useState(false);
  const [typedLength, setTypedLength] = useState(0);
  const [typingFinished, setTypingFinished] = useState(false);
  const beamReveal = clamp((revealProgress - 0.82) / 0.18, 0, 1);
  const typedLead = HOME_COPY.slice(0, Math.min(typedLength, HOME_COPY_LEAD.length));
  const typedName =
    typedLength > HOME_COPY_LEAD.length
      ? HOME_COPY.slice(
          HOME_COPY_LEAD.length,
          Math.min(typedLength, HOME_COPY_LEAD.length + HOME_COPY_NAME.length),
        )
      : "";
  const typedTail =
    typedLength > HOME_COPY_LEAD.length + HOME_COPY_NAME.length
      ? HOME_COPY.slice(HOME_COPY_LEAD.length + HOME_COPY_NAME.length, typedLength)
      : "";

  useEffect(() => {
    if (revealProgress >= 0.18) {
      setTypingStarted(true);
    }
  }, [revealProgress]);

  useEffect(() => {
    if (!typingStarted) {
      setTypedLength(0);
      setTypingFinished(false);
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      setTypedLength(HOME_COPY.length);
      setTypingFinished(true);
      return;
    }

    if (typedLength >= HOME_COPY.length) {
      setTypingFinished(true);
      return;
    }

    const currentCharacter = HOME_COPY[typedLength];
    const previousCharacter = typedLength > 0 ? HOME_COPY[typedLength - 1] : "";

    let delay = 28;

    if (typedLength === 0) {
      delay = 120;
    } else if (currentCharacter === " ") {
      delay = 10;
    } else if (/[.,]/.test(previousCharacter)) {
      delay = 132;
    } else if (/[A-Z]/.test(currentCharacter) && typedLength > 1) {
      delay = 34;
    } else if (/[,]/.test(currentCharacter)) {
      delay = 70;
    } else if (/[.]/.test(currentCharacter)) {
      delay = 92;
    } else {
      delay = 28;
    }

    typingTimeoutRef.current = window.setTimeout(() => {
      setTypedLength((current) => current + 1);
    }, delay);

    return () => {
      if (typingTimeoutRef.current) {
        window.clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [typedLength, typingStarted]);

  useEffect(() => {
    const glCanvas = glCanvasRef.current;
    const trailCanvas = trailCanvasRef.current;
    const hero = heroRef.current;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!glCanvas || !trailCanvas || !hero) {
      return;
    }

    if (reducedMotion) {
      setRevealProgress(1);
      return;
    }

    const gl = glCanvas.getContext("webgl", {
      alpha: true,
      antialias: false,
    });
    const trailContext = trailCanvas.getContext("2d");

    if (!gl || !trailContext) {
      return;
    }

    const webgl = gl;

    const heroElement = hero;
    const glCanvasElement = glCanvas;
    const trailCanvasElement = trailCanvas;
    const ctx = trailContext;

    const vertexShader = compileShader(
      webgl,
      webgl.VERTEX_SHADER,
      vertexShaderSource,
    );
    const fragmentShader = compileShader(
      webgl,
      webgl.FRAGMENT_SHADER,
      fragmentShaderSource,
    );

    if (!vertexShader || !fragmentShader) {
      return;
    }

    const program = webgl.createProgram();

    if (!program) {
      return;
    }

    webgl.attachShader(program, vertexShader);
    webgl.attachShader(program, fragmentShader);
    webgl.linkProgram(program);

    if (!webgl.getProgramParameter(program, webgl.LINK_STATUS)) {
      console.error(webgl.getProgramInfoLog(program));
      return;
    }

    webgl.useProgram(program);

    const positionBuffer = webgl.createBuffer();

    if (!positionBuffer) {
      return;
    }

    webgl.bindBuffer(webgl.ARRAY_BUFFER, positionBuffer);
    webgl.bufferData(
      webgl.ARRAY_BUFFER,
      new Float32Array([
        -1, -1,
        1, -1,
        -1, 1,
        -1, 1,
        1, -1,
        1, 1,
      ]),
      webgl.STATIC_DRAW,
    );

    const positionLocation = webgl.getAttribLocation(program, "a_position");
    webgl.enableVertexAttribArray(positionLocation);
    webgl.vertexAttribPointer(positionLocation, 2, webgl.FLOAT, false, 0, 0);

    const timeLocation = webgl.getUniformLocation(program, "u_time");
    const progressLocation = webgl.getUniformLocation(program, "u_progress");
    const resolutionLocation = webgl.getUniformLocation(program, "u_resolution");

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationFrameId = 0;
    const startTime = performance.now();
    let progress = reducedMotion ? 1 : 0;
    let targetProgress = reducedMotion ? 1 : 0;
    let lastReveal = -1;

    const timeoutIds: number[] = [];
    const trailParticles: TrailParticle[] = [];
    const ambientSnowParticles: AmbientSnowParticle[] = [];
    const pointer = {
      active: false,
      x: 0,
      y: 0,
      previousX: 0,
      previousY: 0,
      seeded: false,
    };

    function seedAmbientSnow() {
      ambientSnowParticles.length = 0;

      const count = Math.max(140, Math.round((width * height) / 8000));

      for (let index = 0; index < count; index += 1) {
        ambientSnowParticles.push({
          alpha: 0.05 + Math.random() * 0.12,
          driftX: -0.02 - Math.random() * 0.11,
          size: 0.8 + Math.random() * 1.8,
          speedY: 0.075 + Math.random() * 0.22,
          x: Math.random() * width,
          y: Math.random() * height,
        });
      }
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = heroElement.clientWidth;
      height = heroElement.clientHeight;

      glCanvasElement.width = Math.max(1, Math.floor(width * dpr));
      glCanvasElement.height = Math.max(1, Math.floor(height * dpr));
      glCanvasElement.style.width = `${width}px`;
      glCanvasElement.style.height = `${height}px`;

      trailCanvasElement.width = Math.max(1, Math.floor(width * dpr));
      trailCanvasElement.height = Math.max(1, Math.floor(height * dpr));
      trailCanvasElement.style.width = `${width}px`;
      trailCanvasElement.style.height = `${height}px`;

      webgl.viewport(0, 0, glCanvasElement.width, glCanvasElement.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedAmbientSnow();
    }

    function emitTrail(x: number, y: number, dx: number, dy: number) {
      const distance = Math.hypot(dx, dy);

      if (distance < 1.5) {
        return;
      }

      const steps = Math.min(8, Math.max(3, Math.round(distance / 10)));

      for (let index = 0; index < steps; index += 1) {
        const step = index / steps;
        trailParticles.push({
          age: 0,
          life: 20 + Math.random() * 14,
          size: 0.8 + Math.random() * 2.2,
          vx: -0.25 - Math.random() * 0.8 - dx * 0.01,
          vy: (Math.random() - 0.5) * 0.28 - dy * 0.003,
          x: x - dx * step + (Math.random() - 0.5) * 3,
          y: y - dy * step + (Math.random() - 0.5) * 3,
        });
      }

      if (trailParticles.length > 180) {
        trailParticles.splice(0, trailParticles.length - 180);
      }
    }

    function handlePointerMove(event: PointerEvent) {
      const rect = heroElement.getBoundingClientRect();
      const nextX = event.clientX - rect.left;
      const nextY = event.clientY - rect.top;

      if (!pointer.seeded) {
        pointer.previousX = nextX;
        pointer.previousY = nextY;
        pointer.seeded = true;
      }

      emitTrail(
        nextX,
        nextY,
        nextX - pointer.previousX,
        nextY - pointer.previousY,
      );

      pointer.active = true;
      pointer.x = nextX;
      pointer.y = nextY;
      pointer.previousX = nextX;
      pointer.previousY = nextY;
    }

    function handlePointerLeave() {
      pointer.active = false;
      pointer.seeded = false;
    }

    function drawTrail(delta: number) {
      ctx.clearRect(0, 0, width, height);

      if (progress > 0.74) {
        const snowStrength = clamp((progress - 0.74) / 0.2, 0, 1);

        for (const particle of ambientSnowParticles) {
          particle.x += particle.driftX * delta;
          particle.y += particle.speedY * delta;

          if (particle.y > height + 18) {
            particle.y = -12;
            particle.x = Math.random() * width;
          }

          if (particle.x < -18) {
            particle.x = width + 12;
            particle.y = Math.random() * height * 0.72;
          }

          ctx.globalAlpha = particle.alpha * snowStrength;
          ctx.fillStyle = "#f7f9fe";
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let index = trailParticles.length - 1; index >= 0; index -= 1) {
        const particle = trailParticles[index];
        particle.age += delta;

        if (particle.age >= particle.life) {
          trailParticles.splice(index, 1);
          continue;
        }

        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;
        particle.vx *= 0.986;
        particle.vy *= 0.987;

        const life = particle.age / particle.life;
        const alpha = (1 - life) * 0.22;
        const radius = particle.size * (0.95 + life * 0.35);

        ctx.globalAlpha = alpha;
        ctx.fillStyle = "#f7f9fe";
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (pointer.active && !reducedMotion) {
        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          34,
        );
        glow.addColorStop(0, "rgba(247, 249, 254, 0.08)");
        glow.addColorStop(1, "rgba(247, 249, 254, 0)");
        ctx.globalAlpha = 1;
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 34, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    }

    let previousTimestamp = performance.now();

    function render(now: number) {
      const elapsed = (now - startTime) * 0.001;
      const delta = Math.min((now - previousTimestamp) / 16.6667, 2.5);
      previousTimestamp = now;

      progress += (targetProgress - progress) * (reducedMotion ? 1 : 0.02);

      const nextReveal = reducedMotion
        ? 1
        : easeInOutCubic(clamp((progress - 0.56) / 0.44, 0, 1));

      if (Math.abs(nextReveal - lastReveal) > 0.012) {
        lastReveal = nextReveal;
        setRevealProgress(nextReveal);
      }

      webgl.uniform1f(timeLocation, elapsed);
      webgl.uniform1f(progressLocation, progress);
      webgl.uniform2f(resolutionLocation, width, height);
      webgl.drawArrays(webgl.TRIANGLES, 0, 6);

      drawTrail(delta);
      animationFrameId = window.requestAnimationFrame(render);
    }

    resize();

    if (!reducedMotion) {
      for (const step of SWEEP_SEQUENCE) {
        const timeoutId = window.setTimeout(() => {
          targetProgress = step.target;
        }, step.time);
        timeoutIds.push(timeoutId);
      }
    }

    heroElement.addEventListener("pointermove", handlePointerMove);
    heroElement.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("resize", resize);

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      heroElement.removeEventListener("pointermove", handlePointerMove);
      heroElement.removeEventListener("pointerleave", handlePointerLeave);
      for (const timeoutId of timeoutIds) {
        window.clearTimeout(timeoutId);
      }
      webgl.deleteBuffer(positionBuffer);
      webgl.deleteProgram(program);
      webgl.deleteShader(vertexShader);
      webgl.deleteShader(fragmentShader);
    };
  }, []);

  return (
    <section className="obsidian-home" ref={heroRef}>
      <canvas
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        ref={glCanvasRef}
      />
      <canvas
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
        ref={trailCanvasRef}
      />
      <div
        aria-hidden="true"
        className="obsidian-right-beam"
        style={{
          opacity: beamReveal * 0.42,
          transform: `translateX(${(1 - beamReveal) * 7}%) translateY(${
            -8 + (1 - beamReveal) * -8
          }%) scale(${0.96 + beamReveal * 0.04})`,
        }}
      />

      <Navbar revealProgress={revealProgress} />

      <div className="obsidian-ui">
        <div
          className="obsidian-title-wrap"
          style={{
            opacity: typingStarted ? 1 : 0,
            transform: `translateY(calc(-50% - 20px + ${(1 - revealProgress) * 18}px))`,
          }}
        >
          <h1
            aria-label={HOME_COPY}
            className={`obsidian-intro${typingStarted ? " is-typing" : ""}`}
            data-node-id="213:333"
          >
            <span aria-hidden="true">
              {typedLead}
              {typedName ? (
                <span className="obsidian-intro-name">{typedName}</span>
              ) : null}
              {typedTail}
              {typingStarted ? (
                <span
                  className={`obsidian-type-cursor${typingFinished ? " is-done" : ""}`}
                />
              ) : null}
            </span>
          </h1>
        </div>
      </div>
    </section>
  );
}
