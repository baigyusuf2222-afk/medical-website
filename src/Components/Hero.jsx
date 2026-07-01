import hospital from "../assets/hospital.jpg";
import { motion } from "framer-motion";

function Hero(){
  return(
    <motion.section 
  id="home"
  className="hero"
      style={{backgroundImage:`url(${hospital})`}}
      initial={{opacity:0}}
      animate={{opacity:1}}
      transition={{duration:1}}
    >

      <motion.div 
        className="hero-text"
        initial={{y:50, opacity:0}}
        animate={{y:0, opacity:1}}
        transition={{duration:0.8}}
      >

        <h1>Your Health, Our Priority</h1>

        <p>
          Advanced healthcare with experienced doctors
          and modern facilities.
        </p>

        <button>
          Book Appointment
        </button>

      </motion.div>

    </motion.section>
  )
}

export default Hero;