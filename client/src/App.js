import AddNewVolunteer from './addNewVolunteer/AddNewVolunteer';
import './App.css';
import DonationProcess from './DonnationProcess/DonationProcess';
import Home from './Home/Home';
import Navbar from './navbar/Navbar';
import Volunteers from './Volunteers/Volunteers';
import { BrowserRouter , Routes , Route } from 'react-router-dom';
import BecomeVolunteer from './BecomeVolunteer/BecomeVolunteer';
import MainLayout from './MainLayout';
import Login from './adminPannel/loginPage/Login';
import ProtectRoute from './protectRoute/ProtectRoute';
import Dashboard from './adminDashboard/Dashboard';
import GetAllVolunteers from './adminPannel/GetAllVolunteers/GetAllVolunteers';
import ContactVolunteer from './adminPannel/contactVolenteer/ContactVolunteer';

function App() {

  return (
    <div className="App">
      
      <BrowserRouter>
      <Routes>
        {/* Page rendering with NavBar */}
        <Route element={<MainLayout />}>   
          <Route path='/' element={<Home />} />
          <Route path='/donation' element={<DonationProcess />} />
          <Route path='/ourVolunteers' element={<Volunteers />} />
          <Route path='/AddNewVolunteer' element={<AddNewVolunteer />} />
          <Route path='/becomeVolunteer' element={<BecomeVolunteer />} />
          
        </Route>
        
        {/* Page rendering without NavBar */}
         <Route path='/admin' element={<Login />} />

         <Route element={
          <ProtectRoute roadminle=""></ProtectRoute>
          }>
            <Route path='/dashboard' element={<Dashboard />} />
           <Route path='/allVolunteers' element={<GetAllVolunteers />} />
           <Route path='/contactVolunteer' element={<ContactVolunteer />} />
         </Route>
          
      </Routes>
      </BrowserRouter>

               


      

    </div>
  );
}

export default App;
