import React from 'react'
import './Home.css'
import { useState , useEffect } from 'react'
import image1 from '../assets/refreshImage/image1.png'
import image2 from '../assets/refreshImage/image2.png'
import image3 from '../assets/refreshImage/image3.png'
import image4 from '../assets/refreshImage/image4.png'
import image5 from '../assets/refreshImage/image5.png'
import image6 from '../assets/refreshImage/image6.png'
import {useNavigate} from 'react-router-dom'

const images = [
    image1,
    image2,
    image3,
    image4,
    image5,
    image6
    ]

function Home() {
    const [image , setImage] = useState("");
    useEffect(() => {
    const randomIndex = Math.floor(Math.random() * images.length);
    setImage(images[randomIndex]);
  }, []);
      const navigate = useNavigate()

  return (
    <div className='containers'>
        
        <h2 className="main-heading" >The Blood Donation</h2>
        <div className='contants'>
            <div className='left-side-contant'>
                <p>Blood donation is a voluntary 
                    process where a healthy person 
                    gives blood, either whole or specific 
                    components (like red cells, platelets, or 
                    plasma), for transfusion to patients needing 
                    it for surgeries, trauma, cancer, blood 
                    disorders, or childbirth, saving lives by 
                    providing essential medical treatment <br/> 
                    "Not all heroes wear capes, some just donate 
                    blood," "A single donation can save up to 
                    three lives," and "Give blood, give hope – 
                    Together we save lives"
                    </p>
            </div>

            <div className='right-side-contant'>
                <img className='leftImage' src={image} alt='random' />
            </div>
            
        </div>
        <div className='viedwDonnatorsButton d-flex justify-content-center mt-3'>
                <button onClick={()=>navigate('/addNewVolunteer')} type="button" className="btn btn-warning">Click here For Donnation</button>
            </div>
    </div>
  )
}

export default Home