import Menu from "../../components/menu/Menu"
import SectionOne from "./SectionOne"
import styles from "./ExamplePageSetup.module.css"
import SectionTwo from "./SectionTwo"
import { useEffect, useRef, useState } from "react"


function ExamplePageSetup(){
  const sectionTwoRef = useRef<HTMLDivElement>(null)
  const [playSectionTwo, setPlaySectionTwo] = useState(false)



  useEffect(() => {
    const section = sectionTwoRef.current
    if (!section) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.5) {
        setPlaySectionTwo(true)
        observer.disconnect() // only needs to fire once
      }
    }, { threshold: 0.5 })

    observer.observe(section)
    return () => observer.disconnect()
  }, [])


  return(
    <>
      <Menu/>
      <div className={styles.CoreContainer}>
        
        <div className={styles.SectionOneContainer}>
          <SectionOne/>
          <div className={styles.TextContainer}>
            <div>
              <h1 className={styles.FirstTitle}>
                <span>The</span> <span>next</span> <span>generation</span> <span>in</span> <span>cycling</span> <span>substances</span>
              </h1>
              <h1 className={styles.SecondTitle}>
              <span>Radioactive</span> <span>Cheetah</span> <span>Blood</span>
              </h1>
            </div>
          </div>
        </div>

        <div ref={sectionTwoRef} className={styles.SectionTwoContainer}>
          <SectionTwo play={playSectionTwo}/>
        </div>



      </div>
    </>
  )
}

export default ExamplePageSetup