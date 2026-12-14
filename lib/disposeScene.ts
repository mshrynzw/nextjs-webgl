import * as THREE from "three"

function disposeMaterial(material: THREE.Material) {
  for (const value of Object.values(material)) {
    if (value instanceof THREE.Texture) {
      value.dispose()
    }
  }
  material.dispose()
}

/** シーン内の Mesh / Line / Points の geometry と material を破棄する */
export function disposeScene(scene: THREE.Scene) {
  scene.traverse((child) => {
    if (
      child instanceof THREE.Mesh ||
      child instanceof THREE.Line ||
      child instanceof THREE.LineSegments ||
      child instanceof THREE.Points
    ) {
      child.geometry?.dispose()
      const mat = child.material
      if (Array.isArray(mat)) {
        mat.forEach(disposeMaterial)
      } else if (mat) {
        disposeMaterial(mat)
      }
    }
  })
}

export function disposeBackground(scene: THREE.Scene) {
  const bg = scene.background
  if (bg instanceof THREE.Texture) {
    bg.dispose()
  }
}