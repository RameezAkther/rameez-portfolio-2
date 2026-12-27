import fragmentSource from './chaos.frag?raw'

const vertexSource = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error('Navbar shader compilation failed', gl.getShaderInfoLog(shader))
    gl.deleteShader(shader)
    return null
  }
  return shader
}

export function createChaosRenderer(gl: WebGLRenderingContext) {
  const program = gl.createProgram()
  if (!program) return null

  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexSource],
    [gl.FRAGMENT_SHADER, fragmentSource],
  ] as const) {
    const shader = compileShader(gl, type, source)
    if (!shader) {
      gl.deleteProgram(program)
      return null
    }
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }

  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error('Navbar shader linking failed', gl.getProgramInfoLog(program))
    gl.deleteProgram(program)
    return null
  }

  const buffer = gl.createBuffer()
  if (!buffer) {
    gl.deleteProgram(program)
    return null
  }
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'a_position')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

  const uniform = (name: string) => gl.getUniformLocation(program, 'u_' + name)
  const resolution = uniform('resolution')
  const time = uniform('time')
  const tap = uniform('tap')
  const amplitude = uniform('amplitude')
  const pulseMin = uniform('pulseMin')
  const pulseMax = uniform('pulseMax')
  gl.uniform1f(uniform('noiseType'), 0)
  gl.uniform1f(uniform('speed'), 1)

  return {
    resize() {
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
      gl.uniform2f(resolution, gl.drawingBufferWidth, gl.drawingBufferHeight)
    },
    draw(phase: number, hover: number, press: number) {
      // Interpolate the supplied resting, hovered and pressed shader settings.
      const mix = (rest: number, active: number, pressed: number) => {
        const current = rest + (active - rest) * hover
        return current + (pressed - current) * press
      }
      gl.uniform1f(time, phase)
      gl.uniform1f(tap, mix(0.5, 1.2, 2.5))
      gl.uniform1f(amplitude, mix(80, 40, 15))
      gl.uniform1f(pulseMin, mix(0.05, 0.1, 0.2))
      gl.uniform1f(pulseMax, mix(0.2, 0.5, 0.8))
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    },
    dispose() {
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    },
  }
}
