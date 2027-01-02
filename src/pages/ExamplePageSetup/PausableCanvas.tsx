import { Canvas, type CanvasProps } from "@react-three/fiber"
import { useEffect, useRef, useState } from "react"


/**
 * All of this uses the "frameloop" prop in Canvas
 * Basically if the user is 1% within the canvas, it will start rendering again.
 * if not, then it pauses thereby saving perfromance when the user scrolls away
 */


function PausableCanvas(props: CanvasProps) { /* allow <Canvas/> props to be the props for <PausableCanvas/> */
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    // 1% rather than 0: a section merely touching the screen edge counts as "intersecting"
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.intersectionRatio >= 0.01),
      { threshold: [0, 0.01] },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} style={{ width: "100%", height: "100%" }}>
      <Canvas {...props} frameloop={inView ? "always" : "never"} />
    </div>
  )
}

export default PausableCanvas