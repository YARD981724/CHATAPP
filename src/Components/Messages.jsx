import React, { useContext, useEffect, useState } from 'react';
import Message from './Message';
import { ChatContext } from '../context/ChatContext';
import { onValue, ref } from 'firebase/database';
import { db } from '../Firebase'; 

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const { data } = useContext(ChatContext);
  const [show, setShow] = useState(true)

  useEffect(() => {
    if (!data.chatId) return;


    const chatMessagesRef = ref(db, `chats/${data.chatId}/messages`); 
    const unsubscribe = onValue(chatMessagesRef, (snapshot) => {
      if (snapshot.exists()) {
        const messagesData = snapshot.val();

        const messagesArray = Object.keys(messagesData).map(key => ({
          id: key, 
          ...messagesData[key]
        }));
        setMessages(messagesArray);
      } else {
        setMessages([]); 
      }
    });

    return () => {
      unsubscribe();
    };
  }, [data.chatId]); 

  console.log(messages);

  return (
    <div className='messages'>
    
      {
        messages.map((m) => (
        <Message message={m} key={m.id} />
      )) 
      }
      
    </div>
  );
};

export default Messages;
