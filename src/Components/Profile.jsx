
// import React, { useContext, useState, useEffect } from 'react';
// import { ChatContext } from '../context/ChatContext';
// import { AuthContext } from '../context/AuthContext';
// import { getDatabase, ref, onValue } from 'firebase/database'; // Import Realtime Database functions
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faClose } from '@fortawesome/free-solid-svg-icons';
// import { NavLink } from 'react-router-dom';
// import user from '../Images/user.png'

// const Profile = () => {
//     const { data } = useContext(ChatContext);
//     const { currentUser } = useContext(AuthContext); 

//     const [receiverCustomProfile, setReceiverCustomProfile] = useState(null);

//     useEffect(() => {
//         if (data.user && data.user.uid) {
//             const db = getDatabase();
//             const receiverRef = ref(db, `users/${data.user.uid}`);

//             const unsubscribe = onValue(receiverRef, (snapshot) => {
//                 if (snapshot.exists()) {
//                     setReceiverCustomProfile(snapshot.val());
//                 } else {
//                     console.log("No custom profile data found for this receiver in Realtime Database.");
//                     setReceiverCustomProfile(null); 
//                 }
//             }, (error) => {
//                 console.error("Error fetching receiver profile from Realtime Database:", error);
//                 setReceiverCustomProfile(null); 
//             });

//             return () => {
//                 unsubscribe();
//             };
//         } else {
//             setReceiverCustomProfile(null);
//         }
//     }, [data.user]); 

//     const displayPhotoURL = receiverCustomProfile?.profile_picture || data.user?.photoURL || user;
//     const displayName = receiverCustomProfile?.username || data.user?.displayName || 'Unknown User';
//     const displayBio = receiverCustomProfile?.bio || 'No bio available.';

//     return (
//         <div className='d-flex align-items-center justify-content-center bg-body-secondary vh-100'>
//             <div className='mb-3 shadow p-5 bg-light w-50 d-flex flex-column align-items-center rounded-2 h-50'>
//             <div className='d-flex justify-content-between align-items-center flex-row'>
//                 <h2>User Profile</h2>
//                <NavLink to='/'> <button className='upClose'><FontAwesomeIcon icon={faClose}/></button></NavLink>
//             </div>
//                 <img src={displayPhotoURL} alt='Receiver Profile' style={{ height: '100px', width: '100px', borderRadius: '50%' }} />
//                 <h1>{displayName}</h1>
//                 <h3>{displayBio}</h3>
//                 {/* {receiverCustomProfile?.email && <p>Email: {receiverCustomProfile.email}</p>} */}
//             </div>
//         </div>
//     );
// };

// export default Profile;


import React, { useContext, useState, useEffect } from 'react';
import { ChatContext } from '../context/ChatContext';
import { AuthContext } from '../context/AuthContext';
import { getDatabase, ref, onValue } from 'firebase/database';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClose } from '@fortawesome/free-solid-svg-icons';
import { NavLink } from 'react-router-dom';
import user from '../Images/user.png';

const Profile = () => {
    const { data } = useContext(ChatContext);
    const { currentUser } = useContext(AuthContext); 

    const [receiverCustomProfile, setReceiverCustomProfile] = useState(null);
    const [isLoading, setIsLoading] = useState(true); // Initialize loading state as true

    useEffect(() => {
        // Only attempt to fetch if data.user and data.user.uid are available
        if (data.user && data.user.uid) {
            setIsLoading(true); // Set loading to true when starting to fetch
            const db = getDatabase();
            const receiverRef = ref(db, `users/${data.user.uid}`);

            const unsubscribe = onValue(receiverRef, (snapshot) => {
                if (snapshot.exists()) {
                    setReceiverCustomProfile(snapshot.val());
                } else {
                    console.log("No custom profile data found for this receiver in Realtime Database.");
                    setReceiverCustomProfile(null); 
                }
                setIsLoading(false); // Data has been received (or confirmed not existing), set loading to false
            }, (error) => {
                console.error("Error fetching receiver profile from Realtime Database:", error);
                setReceiverCustomProfile(null); 
                setIsLoading(false); // An error occurred, so fetching is complete
            });

            // Cleanup function: unsubscribe from the Realtime Database listener
            return () => {
                unsubscribe();
            };
        } else {
            // If there's no user to fetch data for, we're not loading anything
            setReceiverCustomProfile(null);
            setIsLoading(false);
        }
    }, [data.user]); // Re-run effect if data.user changes

    // Derive display values, gracefully handling null states
    const displayPhotoURL = receiverCustomProfile?.profile_picture || data.user?.photoURL || user;
    const displayName = receiverCustomProfile?.username || data.user?.displayName || 'Unknown User';
    const displayBio = receiverCustomProfile?.bio || 'No bio available.';

    // Conditional rendering based on isLoading state
    if (isLoading) {
        return (
            <div className='d-flex align-items-center justify-content-center bg-body-secondary vh-100'>
                <div className='mb-3 shadow p-5 bg-light w-50 d-flex flex-column align-items-center rounded-2 h-50'>
                    <h2>Loading Profile...</h2>
                    {/* You could add a spinner or a skeleton UI here */}
                </div>
            </div>
        );
    }

    // Render the actual profile once loading is complete
    return (
        <div className='d-flex align-items-center justify-content-center bg-body-secondary vh-100'>
            <div className='mb-3 shadow p-5 bg-light w-50 d-flex flex-column align-items-center rounded-2 h-50'>
            <div className='d-flex justify-content-between align-items-center flex-row'>
                <h2>User Profile</h2>
               <NavLink to='/'> <button className='upClose'><FontAwesomeIcon icon={faClose}/></button></NavLink>
            </div>
                <img src={displayPhotoURL} alt='Receiver Profile' style={{ height: '100px', width: '100px', borderRadius: '50%' }} />
                <h1>{displayName}</h1>
                <h3>{displayBio}</h3>
                {/* {receiverCustomProfile?.email && <p>Email: {receiverCustomProfile.email}</p>} */}
            </div>
        </div>
    );
};

export default Profile;
