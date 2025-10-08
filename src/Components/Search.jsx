import user from "../Images/user.png"
import React, { useContext, useState } from 'react';
import { getDatabase, ref, query, orderByChild, equalTo, get, set, update, serverTimestamp } from 'firebase/database';
import { getAuth } from 'firebase/auth'; 
import { AuthContext } from "../context/AuthContext";
import { db } from "../Firebase";


const Search = () => {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [err, setErr] = useState(false);

  const {currentUser} = useContext(AuthContext)

  const handleSearch = async () => {
    setErr(false); 
    setUser(null); 

    const dbInstance = getDatabase();
    const usersRef = ref(dbInstance, "users");

   
    const userQuery = query(usersRef, orderByChild("displayName"), equalTo(username));

    try {
      const snapshot = await get(userQuery);

      if (snapshot.exists()) {
        const auth = getAuth();
        const currentUserUid = auth.currentUser ? auth.currentUser.uid : null;

        const usersData = snapshot.val(); 
        let foundUser = null;

        for (const userId in usersData) {
          if (usersData.hasOwnProperty(userId)) {
            if (currentUserUid && userId === currentUserUid) {
              continue; 
            }
            foundUser = { uid: userId, ...usersData[userId] };
            break; 
          }
        }

        if (foundUser) {
          setUser(foundUser);
        } else {
          setErr(true); 
        }
      } else {
        setErr(true);
      }
    } catch (error) {
      console.error("Error searching for user:", error);
      setErr(true);
      setUser(null);
    }
  };

  const handleKey = (e) => {
    e.code === "Enter" && handleSearch();
  };


  
const handleSelect = async () => {
  if (!currentUser || !user || !currentUser.uid || !user.uid) {
    console.error("Missing current user or selected user data.");
    return;
  }

  const combinedId =
    currentUser.uid > user.uid
      ? currentUser.uid + user.uid
      : user.uid + currentUser.uid;

  const db = getDatabase();

  try {
    const chatRef = ref(db, "Chats/" + combinedId);
    const chatSnapshot = await get(chatRef); 

    if (!chatSnapshot.exists()) {
      await set(chatRef, {
        messages: [], 
      });

      const currentUserChatsRef = ref(db, "userChats/" + currentUser.uid);
      await update(currentUserChatsRef, {
        [combinedId + "/userInfo"]: {
          uid: user.uid,
          displayName: user.displayName,
          photoURL: user.photoURL,
        },
        [combinedId + "/date"]: serverTimestamp(), 
      });

      const selectedUserChatsRef = ref(db, "userChats/" + user.uid);
      await update(selectedUserChatsRef, {
        [combinedId + "/userInfo"]: {
          uid: currentUser.uid,
          displayName: currentUser.displayName,
          photoURL: currentUser.photoURL,
        },
        [combinedId + "/date"]: serverTimestamp(),
      });

      console.log(`New chat "${combinedId}" created successfully!`);
    } else {
      console.log(`Chat "${combinedId}" already exists. Navigating to existing chat.`);
    }
  } catch (error) {
    console.error("Error handling user selection and chat creation:", error);
  }
  setUser(null)
  setUsername("")
};

  return (
    <div className='search'>
      <div className='searchForm'>
        <input
          type='text'
          placeholder='Search...'
          onKeyDown={handleKey}
          onChange={(e) => setUsername(e.target.value)}
          value={username} 
        />
      </div>
      {err && <span className="text-light">User not found!</span>}

      {user && (
        <div className='userChat' onClick={handleSelect}>
          <img src={user.photoURL || user} alt={user.displayName} className='userProfile' />
          <div className='userChatInfo'>
            <span>{user.displayName}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Search;
