import React, { useEffect, useState } from 'react'
import './Dashboard.css'
import AdminNavbar from '../AdminNavbar/AdminNavbar';
import axios from 'axios';
import Button from 'react-bootstrap/esm/Button';
import Swal from 'sweetalert2';

function Dashboard() {
  const [donators,setDonators] = useState([]);

 

  useEffect(()=>{
    const fetchDonators = async () =>{
      try{
        const res = await axios.get("http://localhost:5000/api/getAllDonators")
        console.log(res.data.data);
        
        setDonators(res.data.data);
        
        
      } catch(error){
        console.log(error);
        
      }
    }
    fetchDonators();
  },[])

   const handleDelete = async (id)=>{
    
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
        console.log("done");
        
        await axios.delete(`http://localhost:5000/api/deleteDonators/${id}`)
        setDonators(donators.filter((d)=>d._id !==id))
        Swal.fire(
                  "Deleted!",
                  "Employee has been deleted.",
                  "success"
                );
            
      }

      // await axios.delete(`http://localhost:5000/api/deleteDonators/${id}`)
      // setDonators(donators.filter((d)=>d._id !==id))
    }catch(error){
      console.log(error);
      
    }
  }
  return (
    <div>

      <AdminNavbar />
      <h2 className='tableTitle'>Donators</h2>
      <div className='table-container'>
        
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Sl No.</th>
              <th scope="col">Name</th>
              <th scope="col">Age</th>
              <th scope="col">email</th>
              <th scope="col">District</th>
              <th scope="col">Contact No.</th>
              <th scope="col">Blood Grp</th>


            </tr>
          </thead>
          <tbody>
           {
            donators.map((donator , index)=>{
              return(
          
              <tr key={donator._id}>
              <th scope="row">{index+1}</th>
              <td>{donator.name}</td>
              <td>{donator.age}</td>
              <td>{donator.email}</td>
              <td>{donator.district}</td>
              <td>{donator.phone}</td>
              <td>{donator.bloodGroup}</td>

              <Button variant="danger" onClick={()=>handleDelete(donator._id)} className='removeButton'>Remove</Button>
            </tr>
              )
            })
           }

          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Dashboard