import React from 'react'
import Navbars from './Navbars'
import Search from './Search'
import Chats from './Chats'
const Sidebar = () => {
  return (
    <div className='sidebar'>
    <Navbars/>
    <Search/>
    <Chats/>
    </div>
  )
}

export default Sidebar
