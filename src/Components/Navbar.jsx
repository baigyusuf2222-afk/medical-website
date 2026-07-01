import { useState } from "react";

function Navbar(){

  const [open, setOpen] = useState(false);

  return(
    <nav>

      <h2>HealthCare+</h2>

      <div 
        className="menu-icon"
        onClick={()=>setOpen(!open)}
      >
        ☰
      </div>


      <div className={open ? "nav-links active" : "nav-links"}>

        <a href="#home">Home</a>
        <a href="#services">Services</a>
        <a href="#doctors">Doctors</a>
        <a href="#contact">Contact</a>

      </div>

    </nav>
  )
}

export default Navbar;