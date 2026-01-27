import React from 'react'
import Card from 'react-bootstrap/Card'
import './DonationProcess.css'
import registrationImg from '../assets/DonationProcessImg/registration.png'
import screaningImg from '../assets/DonationProcessImg/screaning.png'
import donationImg from '../assets/DonationProcessImg/donation.png'

function DonationProcess() {
    return (
        <div className='container'>
            <div className='header' >
                <div className='title'>
                    <h2>DONATION PROCESS</h2>
                </div>
                <div className='titleCaption'>
                    <h6>The donation process from the time you arrive center until the time you leave</h6>
                </div>
            </div>
            <div className='row' >
                <div className="col-12 col-md-4">

                    <Card style={{ width: '18rem' }}>
                        <Card.Img className='cardImg' variant="top" src={registrationImg} />
                        <Card.Body>
                            <Card.Title>Registration</Card.Title>
                            <Card.Text>
                                You need to complete a very simple Registration form Which contains all required contact information to enter in the donation process
                            </Card.Text>

                        </Card.Body>
                    </Card>

                </div>
                <div className="col-12 col-md-4">

                    <Card style={{ width: '18rem' }}>
                        <Card.Img className='cardImg' variant="top" src={screaningImg} />
                        <Card.Body>
                            <Card.Title>Screening</Card.Title>
                            <Card.Text>
                                A drop of blood from your finger will take for simple test to ensure that your blood iron levels are proper enough for donation procwss
                            </Card.Text>

                        </Card.Body>
                    </Card>

                </div>
                <div className="col-12 col-md-4">

                    <Card style={{ width: '18rem' }}>
                        <Card.Img className='cardImg' variant="top" src={donationImg} />
                        <Card.Body>
                            <Card.Title>Donation</Card.Title>
                            <Card.Text>
                                After ensuring and passed screening test successfully you will be direct to donor bed for donation it will take only 10-15 minute
                            </Card.Text>

                        </Card.Body>
                    </Card>

                </div>
            </div>

        </div>
    )
}

export default DonationProcess