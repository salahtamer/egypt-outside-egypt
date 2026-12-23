import { Component, Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, OrbitControls, Bounds, Center, Html } from '@react-three/drei'

// Shows a picture instead of the model if 3D fails (the internet dropped, or the browser blocks WebGL)
class ModelError extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  tryAgain = () => {
    useGLTF.clear(this.props.path) // forget the failed download
    this.setState({ failed: false }) // show the viewer again, which downloads the model again
  }
  render() {
    return this.state.failed
      ? <div className="viewer message">
          <img src={this.props.image} alt={this.props.name} />
          <p>The 3D model could not open here, so this is a picture of it.</p>
          <button className="button" onClick={this.tryAgain}>Try again</button>
        </div>
      : this.props.children
  }
}

function Model({ path, name }) {
  const { scene } = useGLTF(path)
  const group = useRef()
  const [hovered, setHovered] = useState(false)
  // Auto-spin: runs every frame, stops while the mouse is over the model
  useFrame((_, delta) => { if (!hovered) group.current.rotation.y += delta * 0.4 })
  return (
    <group ref={group} scale={hovered ? 1.08 : 1}
      onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
      <Center><primitive object={scene} /></Center>
      {hovered && <Html center><span className="label">{name}</span></Html>}
    </group>
  )
}

// zoom={false} keeps the mouse wheel for scrolling the page
export default function Viewer({ path, image, name, zoom = true }) {
  return (
    <ModelError key={path} path={path} image={image} name={name}>
      <div className="viewer" role="img" aria-label={`3D model of ${name}`}>
        <Canvas camera={{ position: [0, 1, 5], fov: 45 }}>
          <ambientLight intensity={1.2} />
          <directionalLight position={[4, 6, 5]} intensity={2} />
          <Suspense fallback={<Html center>Loading model…</Html>}>
            <Bounds fit clip margin={1.3}><Model path={path} name={name} /></Bounds>
          </Suspense>
          <OrbitControls makeDefault enableZoom={zoom} />
        </Canvas>
      </div>
    </ModelError>
  )
}
