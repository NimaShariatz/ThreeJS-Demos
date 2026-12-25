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
        </div>


      </div>
    </>
  )
}

export default ExamplePageSetup