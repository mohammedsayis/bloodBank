import React, { useEffect, useState } from 'react'
import AdminNavbar from '../../AdminNavbar/AdminNavbar'
import axios from 'axios'
import './GetAllVolunteers.css'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';

function GetAllVolunteers() {
  const [volunteers, setVolunteers] = useState([])

  const navigate = useNavigate();

  useEffect(() => {
    const fetchVolunteers = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/getAllVolunteers')
        setVolunteers(res.data.data)
      } catch (error) {
        console.log(error);
      }
    }
    fetchVolunteers();
  }, [])

  // to delete this volunteer
  const handleRemove= async(id)=>{    
    try{
      const result = await Swal.fire({
      title:"Are you sure?",
      text:"You won't be able to revert this!",
      icon:"warning",
      confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
      showCancelButton: true,
      confirmButtonText:"Yes, delete it!"
    })
    if(result.isConfirmed){
      await axios.delete(`http://localhost:5000/api/deleteVolunteer/${id}`)
    setVolunteers(volunteers.filter((d)=>d._id !==id))
    Swal.fire(
          "Deleted!",
          "Employee has been deleted.",
          "success"
        );
    }
    }catch(error){
      console.log(error);
      
    }
    
  }

  //to send message to this volunteer 
  const handleContact = (id)=>{
    navigate('/contactVolunteer',{ state : id })
    
  }

  return (
    <div className='contant'>
      <AdminNavbar />
      <h2 className='title'>View all Volunteers</h2>
      <div className='card-contant'>
        { 
          volunteers.map((volunteer, index) => {
            return (
              <Card key={volunteer._id} style={{ width: '18rem' }}>
                <Card.Body>
                  <Card.Title>{volunteer.name}</Card.Title>
                  <Card.Text>
                    Age : {volunteer.age}
                  </Card.Text>
                  <Card.Text>
                    Email : {volunteer.email}
                  </Card.Text>
                  <Card.Text>
                    District : {volunteer.district}
                  </Card.Text>
                  <Card.Text>
                    Contact Number : {volunteer.phone}
                  </Card.Text>
                  <Card.Text>
                    Gender : {volunteer.gender}
                  </Card.Text>
                  <div className='button-group'>
                    <Button variant="primary" onClick={()=>handleContact(volunteer)}>Connect</Button>
                  <Button variant="warning" onClick={()=>handleRemove(volunteer._id)}>Remove</Button>
                  </div>
                </Card.Body>
              </Card>
            )
          })
        }
      </div>

    </div>
  )
}

export default GetAllVolunteers