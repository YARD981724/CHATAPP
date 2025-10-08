import React, { useContext, useEffect, useState } from 'react';
import { getDatabase, ref, onValue } from 'firebase/database';
import { AuthContext } from '../context/AuthContext';
import { ChatContext } from '../context/ChatContext';

const Chats = () => {
  const [chats, setChats] = useState({}); 
  const [allUsers, setAllUsers] = useState({}); 
  const { currentUser } = useContext(AuthContext);
  const {dispatch} = useContext(ChatContext)

  useEffect(() => {
    if (currentUser && currentUser.uid) {
      const database = getDatabase(); 
      const userChatsRef = ref(database, `userChats/${currentUser.uid}`);

      const unsubscribeChats = onValue(userChatsRef, (snapshot) => {
        const data = snapshot.val();
        setChats(data || {}); 
      }, (error) => {
        console.error("Error fetching user's active chats:", error);
      });

      return () => unsubscribeChats();
    } else {
      setChats({}); 
    }
  }, [currentUser?.uid]); 

  useEffect(() => {
    if (currentUser?.uid) {
      const database = getDatabase(); 
      const usersRef = ref(database, 'users'); 

      const unsubscribeAllUsers = onValue(usersRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const filteredUsers = Object.fromEntries(
            Object.entries(data).filter(([uid]) => uid !== currentUser.uid)
          );
          setAllUsers(filteredUsers);
        } else {
          setAllUsers({}); 
        }
      }, (error) => {
        console.error("Error fetching all users:", error);
      });

      return () => unsubscribeAllUsers();
    } else {
      setAllUsers({}); 
    }
  }, [currentUser?.uid]); 

  console.log("Current user's active chats:", chats);
  console.log("All other users available:", allUsers);

  // This function would be called when a user clicks on an 'allUsers' entry
  // const handleSelectUser = (userUid, userData) => {
  //   console.log(`User ${currentUser.displayName} wants to chat with: ${userData.displayName} (UID: ${userUid})`);
  
  // };
    const handleSelect = (u)=>{
    dispatch({type:"CHANGE_USER", payload:u})
  }

  return (
    <div className='chats-main-container chats'> 

      <div className='active-chats-section'>
        {Object.keys(chats).length > 0 ? (
          Object.entries(chats)
            .sort((a, b) => (b[1].date || 0) - (a[1].date || 0))
            .map(([chatId, chatData]) => (
              <div className='userChat' key={chatId} onClick={()=> handleSelect(chatData.userInfo)}>
                <img
                  src={chatData.userInfo?.photoURL || 'https://via.placeholder.com/50/CCCCCC/FFFFFF?text=P'}
                  alt='chat partner'
                />
                <div className='userChatInfo'>
                  <span >{chatData.userInfo?.displayName }</span>
                  <p className='last-msg'>{chatData.lastMessage?.text || 'No message yet!'}</p>
                </div>
              </div>
            ))
        ) : (
          <p className='no-chats-message text-light'>You don't have any active chats yet.</p>
        )}
      </div>

      {/* <div className='all-users-section'>
        {Object.keys(allUsers).length > 0 ? (
          Object.entries(allUsers).map(([uid, userData]) => (
            // Make the entire user entry clickable to start a chat
            <div className='userChat' key={uid} onClick={() => handleSelectUser(uid, userData)}>
              <img
                src={userData.photoURL }
                alt='user'
              />
              <div className='userChatInfo'>
                <span>{userData.displayName}</span>
              </div>
            </div>
          ))
        ) : (
          <p className='no-users-message'>No other users to show right now.</p>
        )}
      </div> */}
    </div>
  );
};

export default Chats;
