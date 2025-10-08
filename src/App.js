import React, { useContext } from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Register from './Pages/Register';
import Login from './Pages/Login';
import Home from './Pages/Home';
import { AuthContext } from './context/AuthContext';
import UpdateProfile from './Components/UpdateProfile';
import Profile from './Components/Profile';
const App = () => {

  const {currentUser} = useContext(AuthContext)
  // console.log(currentUser);
  
const ProtectedRoute = ({children})=>{
  if(!currentUser){
    return <Navigate to='login'/>
  }
  return children;
};

  return (
    <div>
     <BrowserRouter>
      <Routes>
       
        <Route path='/'>
          <Route index element={
            <ProtectedRoute>
              <Home/>
            </ProtectedRoute>
          }/>
          <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/> 
        <Route path='/updateProfile' element={<UpdateProfile/>}/>
        <Route path='/profile' element={<Profile/>}/>
        </Route>
       
      </Routes>
     </BrowserRouter>
    </div>
  )
}

export default App
