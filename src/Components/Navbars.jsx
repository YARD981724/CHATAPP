import { signOut } from 'firebase/auth';
import React, { useContext } from 'react'
import { auth } from '../Firebase';
import { AuthContext } from '../context/AuthContext';
import { NavLink } from 'react-router-dom';

const Navbars = () => {
  const {currentUser} = useContext(AuthContext)
  return (
    <div className='navbar'>
      <span className='logo'>ChatsApp</span>
      <div className='user'>
  <NavLink to='/updateProfile'><img src={currentUser.photoURL} alt=''/></NavLink>

        <span>{currentUser.displayName}  </span>
        <button onClick={()=>signOut(auth)}>Logout</button>
      </div>
    </div>
  )
}

export default Navbars;
