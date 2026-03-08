import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from "axios";

function AddNewVolunteer() {
    const navigate = useNavigate();
    const success = false;
    const [donator , setDonator] = useState({
        name : '',
        age : '',
        email : '',
        phone : '',
        gender : '',
        bloodGroup : '',
        district : '',
        lastDonaterdDate : ''
    })

    const handleChange = (e)=>{
        setDonator({...donator, [e.target.name] : e.target.value})
    }

    const handleSubmit = async(e)=>{  // for fetch donators data from front end and send to backend 
        e.preventDefault();
        try{
          const res = await axios.post("http://localhost:5000/api/addDonators",donator)
          alert(res.data.message)
          navigate('/')
        }catch(error){
          alert(error.response?.data?.message || "Something went wrong")
        }
    
    }
  return (
    <div className='container mt-5'>
         <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5 shadow p-4 rounded">
          <h3 className="text-center mb-4">Donator Details Form</h3>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label>Name</label>
              <input type="text" className="form-control" onChange={handleChange} name="name"  required />
            </div>

            <div className="mb-3">
              <label>Age</label>
              <input type="numbedr" className="form-control" onChange={handleChange} name="age"  required />
            </div>

            <div className="mb-3">
              <label>Email</label>
              <input type="text" className="form-control" onChange={handleChange} name="email"   />
            </div>

            <div className="mb-3">
              <label>Phone</label>
              <input type="tel" className="form-control" onChange={handleChange} name="phone"  required />
            </div>

            <div className="mb-3">
              <label>Gender</label>
              <select className="form-control" name="gender" onChange={handleChange}  required>
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>

            <div className="mb-3">
              <label>Blood Group</label>
              <select className="form-control" name="bloodGroup" onChange={handleChange}  required>
                <option value="">Select</option>
                <option>A+ve</option>
                <option>A-ve</option>
                <option>B+ve</option>
                <option>B-ve</option>
                <option>AB+ve</option>
                <option>AB-ve</option>
                <option>O+ve</option>
                <option>O-ve</option>
                
              </select>
            </div>


            <div className="mb-3">
              <label>District</label>
              <select className="form-control" name="district" onChange={handleChange}  required>
                <option value="">Select</option>
                <option >Kasaragod</option>
                <option >Kannur</option>
                <option >Wayanad</option>
                <option>Kozhikode</option>
                <option>Malappuram</option>
                <option>Palakkad</option>
                <option>Thrissure</option>
                <option>Eranakulam</option>
                <option>Kottayam</option>
                <option>Idukki</option>
                <option>Alappuzha</option>
                <option>Pathanamthitta</option>
                <option>Kollam</option>
                <option>Thiruvananthapuram</option>
                <option>Another State</option>
              </select>
            </div>

            

            <button className="btn btn-primary w-100" >Submit</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AddNewVolunteer