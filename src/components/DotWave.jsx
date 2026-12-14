import { useEffect, useRef } from 'react';

const vertexSource = `
attribute vec2 a_position;
uniform vec2 u_resolution;
uniform float u_time;
uniform float u_dpr;
varying float v_alpha;
varying vec3 v_color;

void main() {
  float x = a_position.x;
  float z = a_position.y;
  float y = sin(x * 0.42 + u_time * 0.7) * 0.42;
  y += sin(z * 0.48 - u_time * 0.5) * 0.34;

  float relativeY = y - 2.4;
  float relativeZ = z + 4.0;
  float pitch = -0.30;
  float cosine = cos(pitch);
  float sine = sin(pitch);
  float viewY = relativeY * cosine - relativeZ * sine;
  float viewZ = max(0.1, relativeY * sine + relativeZ * cosine);
  float aspect = u_resolution.x / u_resolution.y;
  float focalX = 1.55;
  float focalY = 4.5;
  vec2 projection = vec2(x / viewZ * focalX / aspect, viewY / viewZ * focalY - 0.75);

  gl_Position = vec4(projection, 0.0, 1.0);
  float nearness = 1.0 - smoothstep(6.0, 34.0, viewZ);
  gl_PointSize = mix(1.0, 5.5, nearness) * u_dpr;

  float sideFade = smoothstep(0.10, 0.42, abs(projection.x));
  float nearFade = smoothstep(3.5, 6.0, viewZ);
  float farFade = 1.0 - smoothstep(28.0, 44.0, viewZ);
  v_alpha = mix(0.08, 0.65, nearness) * sideFade * nearFade * farFade;
  v_color = mix(vec3(0.18, 0.38, 0.72), vec3(0.55, 0.80, 1.0), nearness);
}
`;

const fragmentSource = `
precision mediump float;
varying float v_alpha;
varying vec3 v_color;

void main() {
  float distanceToCenter = length(gl_PointCoord - vec2(0.5));
  float dotShape = 1.0 - smoothstep(0.18, 0.5, distanceToCenter);
  float alpha = dotShape * v_alpha;
  if (alpha < 0.001) discard;
  gl_FragColor = vec4(v_color, alpha);
}
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function DotWave() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      powerPreference: 'low-power',
      premultipliedAlpha: false
    });
    if (!gl) return undefined;

    const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexSource);
    const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
    if (!vertex || !fragment) {
      if (vertex) gl.deleteShader(vertex);
      if (fragment) gl.deleteShader(fragment);
      return undefined;
    }

    const program = gl.createProgram();
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
      return undefined;
    }

    const columns = 104;
    const rows = 72;
    const points = [];
    for (let row = 0; row < rows; row += 1) {
      const z = 2 + (row / (rows - 1)) * 40;
      for (let column = 0; column < columns; column += 1) {
        const x = (column / (columns - 1) - 0.5) * 72;
        points.push(x, z);
      }
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    const position = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const resolution = gl.getUniformLocation(program, 'u_resolution');
    const time = gl.getUniformLocation(program, 'u_time');
    const dpr = gl.getUniformLocation(program, 'u_dpr');

    let frame = 0;
    let inView = true;
    let pixelRatio = 1;
    const startedAt = performance.now();

    const draw = (now) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolution, canvas.width, canvas.height);
      gl.uniform1f(time, motion.matches ? 0 : (now - startedAt) / 1000);
      gl.uniform1f(dpr, pixelRatio);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, points.length / 2);
    };

    const animate = (now) => {
      draw(now);
      frame = inView && !motion.matches ? requestAnimationFrame(animate) : 0;
    };

    const start = () => {
      if (!frame && inView && !motion.matches) frame = requestAnimationFrame(animate);
    };

    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.round(rect.width * pixelRatio));
      const height = Math.max(1, Math.round(rect.height * pixelRatio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      draw(performance.now());
    };

    const onMotionChange = () => {
      stop();
      if (motion.matches) draw(startedAt);
      else start();
    };

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) {
        draw(performance.now());
        start();
      } else {
        stop();
      }
    });
    const resizeObserver = new ResizeObserver(resize);

    visibilityObserver.observe(canvas);
    resizeObserver.observe(canvas);
    motion.addEventListener('change', onMotionChange);
    resize();
    start();

    return () => {
      stop();
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      motion.removeEventListener('change', onMotionChange);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    };
  }, []);

  return <canvas ref={ref} className="cta-dot-wave" aria-hidden="true" />;
}
