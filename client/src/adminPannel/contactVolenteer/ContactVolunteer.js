import React from 'react'
import "./ContactVolunteer.css"
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import axios from 'axios'

function ContactVolunteer() {
    const [message, setMessage] = useState("")
    const location = useLocation();
    const sayis = "sayis";
    const volunteer = location.state
    console.log(volunteer);
    
    
    const handleChange = (e) =>{
        setMessage(e.target.value)
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        try{

            
            const res = await axios.post("http://localhost:5000/api/contact",{message , volunteer});
            alert(res.data.message)
        }catch(error){
            alert("Error sending message")
        }

    }
    if (!volunteer) {
        return <p>Loading...</p>;
    }

    return (
        <div className="contact-container">
            <form className="contact-form" >
                <h2>Contact Us</h2>

                <input
                    type="text"
                    name="name"
                    placeholder={volunteer?.name}

                />

                <input
                    type="email"
                    name="email"
                    placeholder={volunteer?.email}

                />

                <textarea
                    name="message"
                    placeholder="Your Message"
                    rows="4"
                    onChange={handleChange}
                    required
                ></textarea>

                <button type='submit' onClick={handleSubmit}  >Send Message</button>
            </form>
        </div>
    )
}

export default ContactVolunteer