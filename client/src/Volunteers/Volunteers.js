import React from 'react'
import { useNavigate } from 'react-router-dom'
import Card from 'react-bootstrap/Card'
import './Volunteers.css'
import image1 from '../assets/VolunteersImg/Image1.png'
import image2 from '../assets/VolunteersImg/image2.png'
import image3 from '../assets/VolunteersImg/image3.png'

function Volunteers() {
    const navigate = useNavigate()
  return (
    <div>
        <div className='header' >
                        <div className='title'>
                            <h2>OUR VOLUNTEERS</h2>
                        </div>
                        <div className='titleCaption'>
                            <h6>The volunteers who gives their time and talents helps to fullfil our mission.</h6>
                        </div>
                    </div>
                    <div className='row' >
                        <div className="col-12 col-md-4">
        
                            <Card style={{ width: '18rem' }}>
                                <Card.Img className='cardImg' variant="top" src={image1} />
                                <Card.Body>
                                    <Card.Title>Edward Jenner</Card.Title>
                                    <Card.Text>
                                        CO-FOUNDER
                                    </Card.Text>
        
                                </Card.Body>
                            </Card>
        
                        </div>
                        <div className="col-12 col-md-4">
        
                            <Card style={{ width: '18rem' }}>
                                <Card.Img className='cardImg' variant="top" src={image2} />
                                <Card.Body>
                                    <Card.Title>Elizabeth Blackwell</Card.Title>
                                    <Card.Text>
                                        FOUNDER
                                    </Card.Text>
        
                                </Card.Body>
                            </Card>
        
                        </div>
                        <div className="col-12 col-md-4">
        
                            <Card style={{ width: '18rem' }}>
                                <Card.Img className='cardImg' variant="top" src={image3} />
                                <Card.Body>
                                    <Card.Title>Alexander Fleming</Card.Title>
                                    <Card.Text>
                                        MANAGER
                                    </Card.Text>
        
                                </Card.Body>
                            </Card>
        
                        </div>
                    </div>
                    <div className='becomeVolunteen' >
                        <h3 className='mainText'>WE ARE HELPING PEOPLE FROM MORETHAN 50 YEARS</h3>
                        <p>YOU CAN GIVE BLOOD AT ANY OF OUR BLOOD DONATION VENUE ALL OVER THE WORLD. <br /> YOU HAVE TOTAL SIXTY THOUSANDS DONOR CENTER AND VISIT THOUSAND OF <br/> OTHER VENUE OM VIROUS OCCASIONS</p>
                        <button id='buttonStyle' onClick={()=>navigate('/becomeVolunteer')} className='btn btn-primary' >BECOME A VOLUNTEER </button>
                    </div>
    </div>
  )
}

export default Volunteers