import yusuf from "../assets/yusuf.jpg";
import sameer from "../assets/sameer.jpg";

function Doctors(){

  const doctors = [
    {
      name:"Dr. Yusuf",
      role:"Cardiologist",
      image:yusuf
    },
   
  ];

  return(
    <section id="doctors">

      <h2>Our Doctors</h2>

      <div className="doctor-container">

        {
          doctors.map((doctor)=>(
            <div className="doctor-card">

              <img 
                className="doctor-img"
                src={doctor.image}
                alt={doctor.name}
              />

              <h3>{doctor.name}</h3>
              <p>{doctor.role}</p>

            </div>
          ))
        }

      </div>

    </section>
  )
}

export default Doctors;