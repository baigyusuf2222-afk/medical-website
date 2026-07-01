import { useState } from "react";

function Contact(){

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e){
    e.preventDefault();

    const form = e.target;

    const name = form.name.value;
    const phone = form.phone.value;
    const email = form.email.value;
    const message = form.message.value;

    if(name && phone && email && message){
      setSubmitted(true);
      form.reset();
    }
    else{
      alert("Please fill all fields");
    }
  }

  return(
    <section id="contact" className="contact">

      <h2>Book Appointment</h2>

      <form className="contact-form" onSubmit={handleSubmit}>

        <input 
          name="name"
          type="text"
          placeholder="Your Name"
        />

        <input 
          name="phone"
          type="text"
          placeholder="Phone Number"
        />

        <input 
          name="email"
          type="email"
          placeholder="Email"
        />

        <textarea 
          name="message"
          placeholder="Your Message">
        </textarea>

        <button type="submit">
          Submit
        </button>

      </form>

      {
        submitted &&
        <p className="success">
          Appointment request submitted successfully ✅
        </p>
      }

    </section>
  )
}

export default Contact;