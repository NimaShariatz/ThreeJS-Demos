import Menu from "../../components/menu/Menu"
import SectionOne from "./SectionOne"
import styles from "./ExamplePageSetup.module.css"


function ExamplePageSetup(){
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
                <span>Cheetah</span> <span>Blood</span>
              </h1>
            </div>
          </div>
        </div>

        <div className={styles.SectionTwoContainer}>
          <p>asdasd</p>
        </div>



      </div>
    </>
  )
}

export default ExamplePageSetup