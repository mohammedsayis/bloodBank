   
import { Navigate , Outlet } from "react-router-dom";


const protectRoute = ()=>{
    const token = localStorage.getItem('token');


    return token ? <Outlet /> : <Navigate to='/admin' replace /> 
}

export default protectRoute;