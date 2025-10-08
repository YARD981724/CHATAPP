import React, { useContext, useState, useRef, useEffect } from 'react'; 
import { AuthContext } from '../context/AuthContext';
import { ChatContext } from '../context/ChatContext';
import camera from '../Images/picture.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Picker from '@emoji-mart/react';
import dataEmoji from '@emoji-mart/data';

import { ref as dbRef, push, serverTimestamp, update } from 'firebase/database';
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../Firebase';
import { v4 as uuid } from 'uuid';
import { faClose, faLaugh, faPaperPlane } from '@fortawesome/free-solid-svg-icons';


const Input = () => {
  const [text, setText] = useState('');
  const [img, setImg] = useState(null);
  const [error, setError] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [isPickerVisible, setPickerVisible] = useState(false);

  const emojiPickerRef = useRef(null);
  const emojiButtonRef = useRef(null);

  const { currentUser } = useContext(AuthContext);
  const { data } = useContext(ChatContext);

  const toggleEmojiPicker = () => {
    setPickerVisible(prev => !prev);
  };

  const handleEmojiSelect = (emoji) => {
    setText(prevText => prevText + emoji.native); 
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isPickerVisible &&
        emojiPickerRef.current &&
        !emojiPickerRef.current.contains(event.target) &&
        emojiButtonRef.current &&
        !emojiButtonRef.current.contains(event.target) 
      ) {
        setPickerVisible(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isPickerVisible]); 

  const handleSend = async () => {
    if (isSending || !data.chatId || !data.user?.uid || (!text.trim() && !img)) {
      if (!text.trim() && !img) {
        setError("Please type a message or select an image to send.");
      }
      // console.warn("Attempted to send message without recipient, while sending, or with no content.");
      return;
    }

    setIsSending(true);
    setError(null);

    try {
      let downloadURL = null;
      let messageContent = text.trim(); 

      if (img) {
        const fileName = `${uuid()}_${img.name}`;
        const storagePath = `chat_images/${data.chatId}/${currentUser.uid}/${fileName}`;
        const imageRef = storageRef(storage, storagePath);

        await uploadBytes(imageRef, img);
        downloadURL = await getDownloadURL(imageRef);
        console.log("Image uploaded to Cloud Storage:", downloadURL);

        if (!messageContent) {
            messageContent = "[Image]"; 
        }
      }

      const message = {
        text: messageContent, 
        senderId: currentUser.uid,
        date: serverTimestamp(),
        ...(downloadURL && { img: downloadURL }),
      };

      const messagesListRef = dbRef(db, `chats/${data.chatId}/messages`);
      await push(messagesListRef, message);

      console.log("Message successfully pushed to Realtime DB:", message);

      const updateData = {
        lastMessage: {
          text: messageContent, 
          senderId: currentUser.uid,
        },
        date: serverTimestamp(),
      };

      await update(dbRef(db, `userChats/${currentUser.uid}/${data.chatId}`), updateData);
      await update(dbRef(db, `userChats/${data.user.uid}/${data.chatId}`), updateData);

      console.log("userChats updated for sender and recipient.");

      setText('');
      setImg(null);
      setPickerVisible(false); 
      setError(null);

    } catch (err) {
      console.error("Error sending message:", err);
      setError("Failed to send message. Please try again. " + err.message);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && (text.trim() || img)) { // Only send if there's content
      e.preventDefault(); 
      handleSend();
    }
  };

  return (
    <div className='input'>
      {error && <p className="error-message">{error}</p>}
      {/* Emoji picker toggle button */}
      <div className='dropup-center'>
          <button
            ref={emojiButtonRef} // Attach ref to the button
            style={{ border: 'none', outline:'none', background: 'none', cursor: 'pointer' }}
            aria-expanded={isPickerVisible}
            onClick={toggleEmojiPicker}
            disabled={isSending || !data.chatId}
          >
            <FontAwesomeIcon icon={faLaugh} />
          </button>
          {/* Emoji Picker */}
          {isPickerVisible && (
            <div
              ref={emojiPickerRef} 
              className={`dropdown-menu up`}>
              <Picker
                data={dataEmoji}
                previewPosition='none'
                onEmojiSelect={handleEmojiSelect}
                // theme="dark" 
              />
            </div>
          )}
        </div>

      {/* Message input field */}
      <input
        type='text'
        placeholder='Type a message...'
        onChange={(e) => setText(e.target.value)}
        value={text} 
        disabled={isSending || !data.chatId}
        onKeyPress={handleKeyPress}
      />
      <div className='send'>
        <label htmlFor='image-file'>
          <img src={img ? URL.createObjectURL(img) : camera} alt='Camera' className='camera' />
          <input
            type='file'
            style={{ display: 'none'  }}
            id='image-file'
            accept="image/*"
            onChange={(e) => { setImg(e.target.files[0]); setError(null); }}
            disabled={isSending || !data.chatId}
          />
        </label>
        {img && (
          <span className="image-preview-name">
            <button
              style={{height:'auto', width:'auto', border:'none', outline:'none', marginRight:'10px', color:'red', background: 'none', cursor: 'pointer'}}
              onClick={() => setImg(null)}
              disabled={isSending}
            >
              <FontAwesomeIcon icon={faClose}/>
            </button>
          </span>
        )}
        <button
          onClick={handleSend}
          style={{outline:'none', border:'none', background: 'none', cursor: 'pointer'}}
          disabled={isSending || (!text.trim() && !img) || !data.chatId} // Disable if nothing to send
        >
          <FontAwesomeIcon icon={faPaperPlane}/>
        </button>
      </div>
    </div>
  );
};

export default Input;
