import Add from '../Images/plus (1).png'
import Camera from '../Images/camera.png'
import Setting from '../Images/setting2.png'
import Messages from './Messages'
import Input from './Input'
import { Link, NavLink } from 'react-router-dom'
import { useContext } from 'react'
import { ChatContext } from '../context/ChatContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEllipsisV } from '@fortawesome/free-solid-svg-icons'
const Chat = () => {

  const {data } = useContext(ChatContext)


  return (
    // <div className='chat'>
    //     <div className='chatInfo'>
    //     <img src={data.user?.photoURL} style={{width:30, height:30, borderRadius:'50%'}}/>
    //     <span>{data.user?.displayName}</span>
    //       <div className='chatIcons'>
    //         <p>V</p>
    //         <p><NavLink to='/updateProfile'>Profile</NavLink></p>
    //         <p>More</p>
    //       </div>
    //     </div>
      // <Messages/>
      // <Input/>
    // </div>

    <div className='chat'>
          <div className='userMoreIcons'>
            <div className='chatInfo'>
           <img src={data.user?.photoURL} alt='' style={{width:35, height:35, borderRadius:'50%', background:'#ddddf7'}}/>
            <NavLink to='/profile' style={{textDecoration:'none', color:'#fff'}}> <span>{data.user?.displayName}</span> </NavLink>
           
          </div>
          <div className='chatIcons'>
            <button style={{border:'none', outline:'none', background:'#5d5b8d', color:'#fff'}}><FontAwesomeIcon icon={faEllipsisV}/></button>
          </div>
          </div>
          <Messages/>
      <Input/>
        </div>


  )
}

export default Chat
