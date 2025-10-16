// // import React, { useState, useEffect } from "react";

// // const EventsList = () => {
// //   // State to store events
// //   const [events, setEvents] = useState([]);

// //   // Fetch events data from the backend
// //   useEffect(() => {
// //     const fetchEvents = async () => {
// //       try {
// //         const response = await fetch("http://localhost:5000/events");
// //         const data = await response.json();
// //         if (data.events) {
// //           setEvents(data.events);  // Update the state with the events data
// //         }
// //       } catch (error) {
// //         console.error("Error fetching events:", error);
// //       }
// //     };

// //     fetchEvents();  // Call the fetch function when the component mounts
// //   }, []);  // Empty dependency array means it runs only once when the component mounts

// //   return (
// //     <div className="events-container">
// //       <h2>Upcoming Events</h2>
// //       <div className="events-list">
// //         {events.map((event) => (
// //           <div key={event.id} className="event-item">
// //             <h3>{event.title}</h3>
// //             <p><strong>Date:</strong> {event.date}</p>
// //             <p><strong>Time:</strong> {event.time}</p>
// //             <p><strong>Location:</strong> {event.venue}</p>
// //             <p>{event.description}</p>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default EventsList;


// // // import React from "react";

// // // const EventsList = () => {
// // //   // Sample events data
// // //   const events = [
// // //     { id: 1, title: "Tech Conference 2025", date: "April 10, 2025", location: "Auditorium A" },
// // //     { id: 2, title: "Music Festival", date: "May 15, 2025", location: "Main Hall" },
// // //     { id: 3, title: "Startup Pitch", date: "June 20, 2025", location: "Conference Room 2" },
// // //   ];

// // //   return (
// // //     <div className="events-container">
// // //       <h2>Upcoming Events</h2>
// // //       <ul className="events-list">
// // //         {events.map((event) => (
// // //           <li key={event.id} className="event-item">
// // //             <div className = "event"><h3>{event.title}</h3>
// // //             <p><strong>Date:</strong> {event.date}</p>
// // //             <p><strong>Location:</strong> {event.location}</p></div>
// // //           </li>
// // //         ))}
// // //       </ul>
// // //     </div>
// // //   );
// // // };

// // // export default EventsList;




// import React, { useState, useEffect } from "react";
// import { useSelector } from "react-redux";  // Import useSelector to access Redux state

// const EventsList = () => {
//   const [events, setEvents] = useState([]);
//   const userEmail = useSelector((state) => state.email.userEmail);  // ✅ Get user email from Redux

//   useEffect(() => {
//     const fetchEvents = async () => {
//       try {
//         const response = await fetch("http://localhost:5000/events");
//         const data = await response.json();
//         if (data.events) {
//           setEvents(data.events);
//         }
//       } catch (error) {
//         console.error("Error fetching events:", error);
//       }
//     };

//     fetchEvents();
//   }, []);

//   return (
//     <div className="events-container">
//       <h2>Upcoming Events</h2>
//       {userEmail && <p>Logged in as: <strong>{userEmail}</strong></p>}  {/* ✅ Display user email */}
      
//       <div className="events-list">
//         {events.map((event) => (
//           <div key={event.id} className="event-item">
//             <h3>{event.title}</h3>
//             <p><strong>Date:</strong> {event.date}</p>
//             <p><strong>Time:</strong> {event.time}</p>
//             <p><strong>Location:</strong> {event.venue}</p>
//             <p>{event.description}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default EventsList;


// import React, { useState, useEffect } from "react";
// import { useSelector } from "react-redux";
// import Toast from "./Toast"; 
// //import './Eventslist.css';
// const EventsList = () => {
//   const [events, setEvents] = useState([]);
//   const [toastMsg, setToastMsg] = useState("Login Successful"); // ⬅️ for toast
//   const userEmail = useSelector((state) => state.email.userEmail);
//   const loginMessage = useSelector((state) => state.auth.message); // ⬅️ from Redux
//   const dispatch = useDispatch();

//   useEffect(() => {
//     if (loginMessage) {
//       setToastMsg(loginMessage);          // Show the toast
//       dispatch(clearMessage());           // Clear message from Redux after showing
//     }
//   }, [loginMessage, dispatch]);

//   useEffect(() => {
//     const fetchEvents = async () => {
//       try {
//         const response = await fetch("http://localhost:5000/events");
//         const data = await response.json();
//         if (data.events) {
//           setEvents(data.events);
//         }
//       } catch (error) {
//         console.error("Error fetching events:", error);
//       }
//     };

//     fetchEvents();
//   }, []);

//   // 🔵 Function to handle event registration
//   const handleRegister = async (eventTitle) => {
//     if (!userEmail) {
//       alert("Please log in to register for events.");
//       return;
//     }

//     try {
//       const response = await fetch("http://localhost:5000/registerForEvent", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ userEmail, eventTitle }),
//       });

//       const data = await response.json();
//       alert(data.message);
//     } catch (error) {
//       console.error("Error registering for event:", error);
//       alert("Registration failed.");
//     }
//   };

//   return (
//     <div className="events-container">
//       <h2>Upcoming Events</h2>
//       {userEmail && <p>Logged in as: <strong>{userEmail}</strong></p>}
      
//       <div className="events-list" >
//         {events.map((event) => (
//           <div key={event.id} className="event-item">
//             <h3>{event.title}</h3>
//             <p><strong>Date:</strong> {event.date}</p>
//             <p><strong>Time:</strong> {event.time}</p>
//             <p><strong>Location:</strong> {event.venue}</p>
//             <p>{event.description}</p>
            
//             {/* ✅ "Register Now" Button */}
//             <button onClick={() => handleRegister(event.title)}>Register Now</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default EventsList;

// import React, { useState, useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { clearMessage } from "./AuthSlice"; // <-- import clearMessage
// import Toast from "./Toast"; 
// import { useNavigate } from "react-router-dom";              // <-- use your Toast component

// const EventsList = () => {
//   const [events, setEvents] = useState([]);
//   const [toastMsg, setToastMsg] = useState(""); // ⬅️ for toast
//   const userEmail = useSelector((state) => state.email.userEmail);
//   const loginMessage = useSelector((state) => state.auth.message); // ⬅️ from Redux
//   const dispatch = useDispatch();
//   const navigate = useNavigate(); 

//   useEffect(() => {
//     if (loginMessage) {
//       setToastMsg(loginMessage);          // Show the toast
//       dispatch(clearMessage());           // Clear message from Redux after showing
//     }
//   }, [loginMessage, dispatch]);

//   useEffect(() => {
//     const fetchEvents = async () => {
//       try {
//         const response = await fetch("http://localhost:5000/events");
//         const data = await response.json();
//         if (data.events) {
//           setEvents(data.events);
//         }
//       } catch (error) {
//         console.error("Error fetching events:", error);
//       }
//     };

//     fetchEvents();
//   }, []);

//   const handleRegister = async (eventTitle) => {
//     if (!userEmail) {
//       alert("Please log in to register for events.");
//       return;
//     }

//     try {
//       const response = await fetch("http://localhost:5000/registerForEvent", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ userEmail, eventTitle }),
//       });

//       const data = await response.json();
//       alert(data.message);
//     } catch (error) {
//       console.error("Error registering for event:", error);
//       alert("Registration failed.");
//     }
//   };

//   return (
//     <div className="events-container">
//       {/* <h2>Upcoming Events</h2>
//       <button
//   type="button"  // <--- Add this to prevent form submission
//   className="auth-button"
//   onClick={() => navigate("/")}
// >
//   Back
// </button> */}
// <div className="admin-header">
//   <h1 className="admin-heading">Upcoming Events</h1>
//   <button
//     type="button"
//     className="back-button"
//     onClick={() => navigate("/")}
//   >
//     ⬅ Back
//   </button>
// </div>
//       {userEmail && <p>Logged in as: <strong>{userEmail}</strong></p>}
      
//       <div className="events-list">
//         {/* {events.map((event) => (
//           <div key={event.id} className="event-item">
//             <h3>{event.title}</h3>
//             <p><strong>Date:</strong> {event.date}</p>
//             <p><strong>Time:</strong> {event.time}</p>
//             <p><strong>Location:</strong> {event.venue}</p>
//             <p>{event.description}</p>
//             <button onClick={() => handleRegister(event.title)}>Register Now</button>
//           </div>
//         ))} */}
//         {events.map((event) => {
//   const isFull = event.current_registrations >= event.Max_registrations;

//   return (
//     <div key={event.id} className="event-item">
//       <h3>{event.title}</h3>
//       <p><strong>Date:</strong> {event.date}</p>
//       <p><strong>Time:</strong> {event.time}</p>
//       <p><strong>Location:</strong> {event.venue}</p>
//       <p>{event.description}</p>
//       <p><strong>Registered:</strong> {event.current_registrations} / {event.Max_registrations}</p>
//       <button
//         onClick={() => handleRegister(event.title)}
//         disabled={isFull}
//         style={{ backgroundColor: isFull ? "#aaa" : "#4CAF50", cursor: isFull ? "not-allowed" : "pointer" }}
//       >
//         {isFull ? "Event Full" : "Register Now"}
//       </button>
//     </div>
//   );
// })}

//       </div>

//       {/* ✅ Toast message */}
//       {toastMsg && <Toast message={toastMsg} onClose={() => setToastMsg("")} />}
//     </div>
//   );
// };

// export default EventsList;

import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearMessage, restoreAuth, logout } from "./AuthSlice";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from 'react-toastify';
import { FaSearch, FaFilter, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import 'react-toastify/dist/ReactToastify.css';

const EventsList = () => {
  const [events, setEvents] = useState([]);
  const [academicEvents, setAcademicEvents] = useState([]);
  const [nonAcademicEvents, setNonAcademicEvents] = useState([]);
  const [currentEventType, setCurrentEventType] = useState('academic');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const [registeredEvents, setRegisteredEvents] = useState([]);
  
  const userEmail = useSelector((state) => state.email.userEmail);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const authUserEmail = useSelector((state) => state.auth.userEmail);
  const loginMessage = useSelector((state) => state.auth.message);
  const dispatch = useDispatch();
  const navigate = useNavigate(); 

  // ✅ Restore authentication state on component mount
  useEffect(() => {
    dispatch(restoreAuth());
  }, [dispatch]);

  useEffect(() => {
    // Check authentication using both Redux state and localStorage fallback
    const authData = localStorage.getItem('auth');
    const isLoggedIn = isAuthenticated || (authData && JSON.parse(authData).isAuthenticated);
    const currentUserEmail = authUserEmail || (authData && JSON.parse(authData).userEmail);

    if (!isLoggedIn || !currentUserEmail) {
      toast.error("Please log in to access the events list.");
      navigate("/authPage");
      return;
    }

    // If user is authenticated but Redux state is not updated, restore it
    if (!isAuthenticated && authData) {
      dispatch(restoreAuth());
    }
  }, [isAuthenticated, authUserEmail, navigate, dispatch]);

  useEffect(() => {
    if (loginMessage) {
      dispatch(clearMessage());
    }
  }, [loginMessage, dispatch]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch("http://localhost:5000/events");
        const data = await response.json();
        if (data.events) {
          setEvents(data.events);
          
          // Separate events into academic and non-academic
          const academic = data.events.filter(event => 
            event.category === 'academic' || 
            event.title.toLowerCase().includes('gate') ||
            event.title.toLowerCase().includes('hackathon') ||
            event.title.toLowerCase().includes('academic')
          );
          const nonAcademic = data.events.filter(event => 
            event.category === 'non-academic' || 
            !event.title.toLowerCase().includes('gate') &&
            !event.title.toLowerCase().includes('hackathon') &&
            !event.title.toLowerCase().includes('academic')
          );
          
          setAcademicEvents(academic);
          setNonAcademicEvents(nonAcademic);
        }
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };

    fetchEvents();
  }, []);

  // Sample data for demonstration (remove when backend is ready)
  useEffect(() => {
    const sampleAcademicEvents = [
      {
        id: 1,
        title: "Gate Strategies 2026",
        date: "28/05/2025",
        time: "11:57 PM",
        venue: "SAC Auditorium",
        category: "gate",
        sessionLink: "Not yet added",
        registered: true
      },
      {
        id: 2,
        title: "Hackathon",
        date: "30/05/2025",
        time: "9:00 AM",
        venue: "SAC",
        category: "24/7 Hackathon",
        sessionLink: "Not yet added",
        registered: true
      }
    ];
    
    if (academicEvents.length === 0) {
      setAcademicEvents(sampleAcademicEvents);
    }
  }, [academicEvents.length]);

  const handleRegister = async (eventTitle) => {
    const currentUser = userEmail || authUserEmail;
    if (!currentUser) {
      toast.error("Please log in to register for events.");
      return;
    }

    // Immediately add to registered events for instant UI update
    setRegisteredEvents([...registeredEvents, eventTitle]);

    try {
      const response = await fetch("http://localhost:5000/registerForEvent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userEmail: currentUser, eventTitle }),
      });

      const data = await response.json();
      toast.success(data.message);
    } catch (error) {
      console.error("Error registering for event:", error);
      toast.error("Registration failed.");
      
      // Remove from registered events if registration failed
      setRegisteredEvents(registeredEvents.filter(event => event !== eventTitle));
    }
  };

  const filteredEvents = currentEventType === 'academic' ? academicEvents : nonAcademicEvents;
  const filteredBySearch = filteredEvents.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.venue.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const eventsPerPage = 2;
  const totalPages = Math.ceil(filteredBySearch.length / eventsPerPage);
  const startIndex = currentPage * eventsPerPage;
  const displayedEvents = filteredBySearch.slice(startIndex, startIndex + eventsPerPage);

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  return (
    <div className="events-dashboard">
      {/* Background Image */}
      <div 
        className="events-background"
        style={{
          backgroundImage: `url('/background_audit.png')`
        }}
      ></div>
      
      {/* Main Content */}
      <div className="events-content">
        {/* Header Section */}
        <div className="events-header">
          <div className="events-title-section">
            <h1 className="events-main-title">Upcoming Events</h1>
            <p className="user-info">Logged in as: <strong>{userEmail || authUserEmail}</strong></p>
          </div>
          
          {/* Search and Filter */}
          <div className="search-filter-section">
            <div className="search-bar">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search for Events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            <button className="filter-button">
              <FaFilter className="filter-icon" />
              Filter
            </button>
          </div>
        </div>

        {/* Event Type Navigation */}
        <div className="event-type-nav">
          <button
            className={`event-type-btn ${currentEventType === 'academic' ? 'active' : ''}`}
            onClick={() => setCurrentEventType('academic')}
          >
            Academic Events
          </button>
          <button
            className={`event-type-btn ${currentEventType === 'non-academic' ? 'active' : ''}`}
            onClick={() => setCurrentEventType('non-academic')}
          >
            Non-Academic Events
          </button>
        </div>

        {/* Current Event Type Title */}
        <h2 className="current-event-type">
          {currentEventType === 'academic' ? 'ACADEMIC EVENTS' : 'NON-ACADEMIC EVENTS'}
        </h2>

        {/* Events Display */}
        <div className="events-display-section">
          {/* Navigation Arrow Left */}
          {displayedEvents.length > 0 && (
            <button className="nav-arrow nav-arrow-left" onClick={prevPage}>
              <FaChevronLeft />
            </button>
          )}

          {/* Events Grid */}
          <div className="events-grid">
            {displayedEvents.length > 0 ? (
              displayedEvents.map((event) => (
                <div key={event.id} className="event-card">
                  <div className="event-header">
                    <h3 className="event-title">{event.title}</h3>
                  </div>
                  
                  <div className="event-details">
                    <div className="event-detail-row">
                      <span className="detail-label">Date:</span>
                      <span className="detail-value">{event.date}</span>
                    </div>
                    <div className="event-detail-row">
                      <span className="detail-label">Time:</span>
                      <span className="detail-value">{event.time}</span>
                    </div>
                    <div className="event-detail-row">
                      <span className="detail-label">Location:</span>
                      <span className="detail-value">{event.venue}</span>
                    </div>
                    <div className="event-detail-row">
                      <span className="detail-label">Category:</span>
                      <span className="detail-value">{event.category}</span>
                    </div>
                    <div className="event-detail-row">
                      <span className="detail-label">Session Link:</span>
                      <span className="detail-value">{event.sessionLink}</span>
                    </div>
                  </div>

                  <div className="event-actions">
                    <button
                      className={`register-btn ${event.registered || registeredEvents.includes(event.title) ? 'registered' : ''}`}
                      onClick={() => handleRegister(event.title)}
                    >
                      {event.registered || registeredEvents.includes(event.title) ? 'REGISTERED' : 'REGISTER NOW'}
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-events">
                <p>No {currentEventType} events found.</p>
              </div>
            )}
          </div>

          {/* Navigation Arrow Right */}
          {displayedEvents.length > 0 && (
            <button className="nav-arrow nav-arrow-right" onClick={nextPage}>
              <FaChevronRight />
            </button>
          )}
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default EventsList;
