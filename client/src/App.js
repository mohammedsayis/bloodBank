import AddNewVolunteer from './addNewVolunteer/AddNewVolunteer';
import './App.css';
import DonationProcess from './DonnationProcess/DonationProcess';
import Home from './Home/Home';
import Navbar from './navbar/Navbar';
import Volunteers from './Volunteers/Volunteers';
import SuccessPage from './successPage/SuccessPage'
import { BrowserRouter , Routes , Route } from 'react-router-dom';
import BecomeVolunteer from './BecomeVolunteer/BecomeVolunteer';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
          <Navbar />  {/* always wisible */}
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/donation' element={<DonationProcess />} />
          <Route path='/ourVolunteers' element={<Volunteers />} />
          <Route path='/AddNewVolunteer' element={<AddNewVolunteer />} />
          <Route path='/success' element={<SuccessPage/>} />
          <Route path='/becomeVolunteer' element={<BecomeVolunteer />} />
        </Routes>
      </BrowserRouter>

      

    </div>
  );
}

export default App;
