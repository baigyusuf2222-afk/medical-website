function Services(){

  const services = [
    {
      title:"Emergency Care",
      desc:"24/7 emergency medical support"
    },
   
    {
      title:"Dental Care",
      desc:"Complete dental solutions"
    },
    {
      title:"Laboratory Tests",
      desc:"Accurate health diagnosis"
    }
  ];

  return(
    <section id="services" className="services">

      <h2>Our Services</h2>

      <div className="service-container">

        {
          services.map((service)=>(
            <div className="service-card">

              <h3>{service.title}</h3>
              <p>{service.desc}</p>

            </div>
          ))
        }

      </div>

    </section>
  )
}

export default Services;