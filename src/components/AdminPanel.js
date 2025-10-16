import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { restoreAuth, logout } from "./AuthSlice";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AdminPanel = () => {
  const [events, setEvents] = useState([]);
  const [academicEvents, setAcademicEvents] = useState([]);
  const [nonAcademicEvents, setNonAcademicEvents] = useState([]);
  const [currentAcademicPage, setCurrentAcademicPage] = useState(0);
  const [currentNonAcademicPage, setCurrentNonAcademicPage] = useState(0);
  const [registeredStudents, setRegisteredStudents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [attendance, setAttendance] = useState({});
  const [isAttendanceModalOpen, setIsAttendanceModalOpen] = useState(false);
  const [showDoubtModal, setShowDoubtModal] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  // ✅ Get authentication state from Redux
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const userRole = useSelector((state) => state.auth.role);
  const userEmail = useSelector((state) => state.auth.userEmail);

  // ✅ Restore authentication state on component mount
  useEffect(() => {
    dispatch(restoreAuth());
  }, [dispatch]);

  // 🛡️ Enhanced admin access check
  useEffect(() => {
    const authData = localStorage.getItem('auth');
    const isLoggedIn = isAuthenticated || (authData && JSON.parse(authData).isAuthenticated);
    const currentRole = userRole || (authData && JSON.parse(authData).role);

    if (!isLoggedIn || currentRole !== "admin") {
      toast.error("Oops! This page is restricted to administrators only.");
      navigate("/adminLogin");
      return;
    }

    // If user is authenticated but Redux state is not updated, restore it
    if (!isAuthenticated && authData) {
      dispatch(restoreAuth());
    }
  }, [isAuthenticated, userRole, navigate, dispatch]);
  
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch("http://localhost:5000/getEvents");
        const data = await response.json();
        console.log("Fetched events:", data);

        if (Array.isArray(data.events)) {
          setEvents(data.events);
          
          // Sample academic events for demonstration
          const sampleAcademicEvents = [
            {
              id: 1,
              title: "Gate Strategies 2026",
              description: "gate",
              date: "28/06/2025",
              time: "11:57 pm",
              venue: "SAC Auditorium",
              sessionLink: "https://meet.google.com/abc-defg-hij",
              registered: false,
              type: "academic"
            },
            {
              id: 2,
              title: "Hackathon",
              description: "24/7 Hackathon",
              date: "30/05/2005",
              time: "9:00 am",
              venue: "SAC",
              sessionLink: "https://meet.google.com/xyz-uvw-rst",
              registered: false,
              type: "academic"
            }
          ];

          // Sample non-academic events for demonstration
          const sampleNonAcademicEvents = [
            {
              id: 3,
              title: "HANUMAN",
              description: "A playful act",
              date: "31/05/2025",
              venue: "SAC Auditorium",
              registered: false,
              type: "non-academic"
            },
            {
              id: 4,
              title: "salaar",
              description: "Salaar",
              date: "05/05/2005",
              venue: "SAC Auditorium",
              registered: false,
              type: "non-academic"
            }
          ];

          setAcademicEvents(sampleAcademicEvents);
          setNonAcademicEvents(sampleNonAcademicEvents);
        } else {
          console.warn("Unexpected data format:", data);
          setEvents([]);
        }
      } catch (error) {
        console.error("Error fetching events:", error);
        setEvents([]);
      }
    };

    fetchEvents();
  }, []);

  const handleDelete = async (eventId, eventType) => {
    try {
      const response = await fetch(`http://localhost:5000/deleteEvent/${eventId}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (response.ok) {
        if (eventType === "academic") {
          setAcademicEvents(academicEvents.filter((event) => event.id !== eventId));
        } else {
          setNonAcademicEvents(nonAcademicEvents.filter((event) => event.id !== eventId));
        }
        toast.success("Event deleted successfully!");
      } else {
        console.error("Error deleting event:", result.message);
        toast.error("Failed to delete event");
      }
    } catch (error) {
      console.error("Error occurred during event deletion:", error);
      toast.error("Failed to delete event");
    }
  };

  const handleEdit = (event) => {
    // TODO: Implement edit functionality
    toast.info("Edit functionality coming soon!");
  };

  const handleManageAttendance = async (eventTitle) => {
    try {
      const response = await fetch(`http://localhost:5000/getRegisteredStudents/${eventTitle}`);
      const data = await response.json();

      if (response.ok) {
        setSelectedEvent(eventTitle);
        setRegisteredStudents(data.registeredStudents || []);
        setIsAttendanceModalOpen(true);
      } else {
        console.error("Error fetching registered students:", data.message);
        toast.error("Failed to fetch registered students");
      }
    } catch (error) {
      console.error("Error fetching registered students:", error);
      toast.error("Failed to fetch registered students");
    }
  };

  const handleGenerateQR = (eventTitle) => {
    // TODO: Implement QR generation
    toast.info("QR generation coming soon!");
  };

  const handleShowDoubts = (eventTitle) => {
    setSelectedEvent(eventTitle);
    setShowDoubtModal(true);
  };

  const handleSendNotification = (eventTitle) => {
    setSelectedEvent(eventTitle);
    setShowNotificationModal(true);
  };

  const handleCheckboxChange = (studentEmail) => {
    setAttendance((prev) => ({
      ...prev,
      [studentEmail]: !prev[studentEmail],
    }));
  };

  const submitAttendance = async () => {
    try {
      for (const studentEmail in attendance) {
        const attended = attendance[studentEmail];

        await fetch("http://localhost:5000/markAttendance", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            eventTitle: selectedEvent,
            studentEmail,
            attended,
          }),
        });
      }

      toast.success("Attendance marked successfully!");
      setIsAttendanceModalOpen(false);
      setSelectedEvent(null);
    } catch (error) {
      console.error("Error marking attendance:", error);
      toast.error("Failed to mark attendance");
    }
  };

  const nextAcademicPage = () => {
    const totalPages = Math.ceil(academicEvents.length / 2);
    if (currentAcademicPage < totalPages - 1) {
      setCurrentAcademicPage(currentAcademicPage + 1);
    }
  };

  const prevAcademicPage = () => {
    if (currentAcademicPage > 0) {
      setCurrentAcademicPage(currentAcademicPage - 1);
    }
  };

  const nextNonAcademicPage = () => {
    const totalPages = Math.ceil(nonAcademicEvents.length / 2);
    if (currentNonAcademicPage < totalPages - 1) {
      setCurrentNonAcademicPage(currentNonAcademicPage + 1);
    }
  };

  const prevNonAcademicPage = () => {
    if (currentNonAcademicPage > 0) {
      setCurrentNonAcademicPage(currentNonAcademicPage - 1);
    }
  };

  const getCurrentAcademicEvents = () => {
    const startIndex = currentAcademicPage * 2;
    return academicEvents.slice(startIndex, startIndex + 2);
  };

  const getCurrentNonAcademicEvents = () => {
    const startIndex = currentNonAcademicPage * 2;
    return nonAcademicEvents.slice(startIndex, startIndex + 2);
  };

  return (
    <div className="admin-interface">
      <ToastContainer />
      
      {/* Top Navigation Bar */}
      <nav className="admin-navbar">
        <div className="admin-logo">
          <h1 className="admin-logo-text">AUDITORIA</h1>
        </div>
        <div className="admin-nav-links">
          <a href="/about" className="admin-nav-link">About</a>
          <a href="/services" className="admin-nav-link">Services</a>
          <a href="/adminPanel" className="admin-nav-link active">Admin Panel</a>
          <button 
            className="admin-logout-btn"
            onClick={() => {
              dispatch(logout());
              navigate("/");
            }}
          >
            <span>Logout</span>
            <span className="logout-icon">↪</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="admin-main-content">
        {/* Header */}
        <div className="admin-interface-header">
          <h1 className="admin-interface-title">Welcome to the Admin Panel</h1>
          <p className="admin-interface-subtitle">Manage events, users, and settings here.</p>
          <button 
            className="admin-back-button"
            onClick={() => navigate("/")}
          >
            ⬅ Back
          </button>
        </div>

      {/* Academic Events Section */}
      <div className="admin-events-section academic-section">
        <div className="admin-section-header">
          <h2 className="admin-section-title">ACADEMIC EVENTS</h2>
          <div className="admin-nav-arrows">
            <button 
              className={`admin-nav-arrow ${currentAcademicPage === 0 ? 'disabled' : ''}`}
              onClick={prevAcademicPage}
              disabled={currentAcademicPage === 0}
            >
              ←
            </button>
            <button 
              className={`admin-nav-arrow ${currentAcademicPage >= Math.ceil(academicEvents.length / 2) - 1 ? 'disabled' : ''}`}
              onClick={nextAcademicPage}
              disabled={currentAcademicPage >= Math.ceil(academicEvents.length / 2) - 1}
            >
              →
            </button>
          </div>
        </div>

        <div className="admin-events-grid">
          {getCurrentAcademicEvents().map((event) => (
            <div key={event.id} className="admin-event-card">
              <div className="admin-event-header">
                <h3 className="admin-event-title">{event.title}</h3>
                <div className="admin-event-actions">
                  <button 
                    className="admin-edit-btn"
                    onClick={() => handleEdit(event)}
                    title="Edit"
                  >
                    ✏️
                  </button>
                  <button 
                    className="admin-delete-btn"
                    onClick={() => handleDelete(event.id, 'academic')}
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </div>
              
              <div className="admin-event-details">
                <div className="admin-event-detail-row">
                  <span className="admin-detail-label">Date:</span>
                  <span className="admin-detail-value">{event.date}</span>
                </div>
                <div className="admin-event-detail-row">
                  <span className="admin-detail-label">Time:</span>
                  <span className="admin-detail-value">{event.time}</span>
                </div>
                <div className="admin-event-detail-row">
                  <span className="admin-detail-label">Location:</span>
                  <span className="admin-detail-value">{event.venue}</span>
                </div>
                <div className="admin-event-detail-row">
                  <span className="admin-detail-label">Description:</span>
                  <span className="admin-detail-value">{event.description}</span>
                </div>
                <div className="admin-event-detail-row">
                  <span className="admin-detail-label">Session Link:</span>
                  <span className="admin-detail-value">{event.sessionLink}</span>
                </div>
              </div>

              <div className="admin-event-buttons">
                <button 
                  className="admin-manage-attendance-btn"
                  onClick={() => handleManageAttendance(event.title)}
                >
                  MANAGE ATTENDANCE
                </button>
                <button 
                  className="admin-generate-qr-btn"
                  onClick={() => handleGenerateQR(event.title)}
                >
                  📱 Generate QR
                </button>
                <button 
                  className="admin-show-doubts-btn"
                  onClick={() => handleShowDoubts(event.title)}
                >
                  SHOW DOUBTS
                </button>
                <button 
                  className="admin-send-notification-btn"
                  onClick={() => handleSendNotification(event.title)}
                >
                  SEND NOTIFICATION
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Non-Academic Events Section */}
      <div className="admin-events-section non-academic-section">
        <div className="admin-section-header">
          <h2 className="admin-section-title">NON-ACADEMIC EVENTS</h2>
          <div className="admin-nav-arrows">
            <button 
              className={`admin-nav-arrow ${currentNonAcademicPage === 0 ? 'disabled' : ''}`}
              onClick={prevNonAcademicPage}
              disabled={currentNonAcademicPage === 0}
            >
              ←
            </button>
            <button 
              className={`admin-nav-arrow ${currentNonAcademicPage >= Math.ceil(nonAcademicEvents.length / 2) - 1 ? 'disabled' : ''}`}
              onClick={nextNonAcademicPage}
              disabled={currentNonAcademicPage >= Math.ceil(nonAcademicEvents.length / 2) - 1}
            >
              →
            </button>
          </div>
        </div>

        <div className="admin-events-grid">
          {getCurrentNonAcademicEvents().map((event) => (
            <div key={event.id} className="admin-event-card">
              <div className="admin-event-header">
                <h3 className="admin-event-title">{event.title}</h3>
                <div className="admin-event-actions">
                  <button 
                    className="admin-edit-btn"
                    onClick={() => handleEdit(event)}
                    title="Edit"
                  >
                    ✏️
                  </button>
                  <button 
                    className="admin-delete-btn"
                    onClick={() => handleDelete(event.id, 'non-academic')}
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </div>
              
              <div className="admin-event-details">
                <div className="admin-event-detail-row">
                  <span className="admin-detail-label">Date:</span>
                  <span className="admin-detail-value">{event.date}</span>
                </div>
                <div className="admin-event-detail-row">
                  <span className="admin-detail-label">Venue:</span>
                  <span className="admin-detail-value">{event.venue}</span>
                </div>
                <div className="admin-event-detail-row">
                  <span className="admin-detail-label">Description:</span>
                  <span className="admin-detail-value">{event.description}</span>
                </div>
              </div>

              <div className="admin-event-buttons">
                <button 
                  className="admin-delete-event-btn"
                  onClick={() => handleDelete(event.id, 'non-academic')}
                >
                  DELETE
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Attendance Modal */}
      {isAttendanceModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <h2>Take Attendance for {selectedEvent}</h2>
            {registeredStudents.length > 0 ? (
              <div className="admin-attendance-list">
                {registeredStudents.map((student, index) => (
                  <div key={index} className="admin-attendance-item">
                    <span>{student.student_email}</span>
                    <input
                      type="checkbox"
                      checked={!!attendance[student.student_email]}
                      onChange={() => handleCheckboxChange(student.student_email)}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <p>No students registered for this event.</p>
            )}
            <div className="admin-modal-buttons">
              <button 
                className="admin-submit-attendance-btn"
                onClick={submitAttendance}
              >
                ✅ Submit Attendance
              </button>
              <button 
                className="admin-close-btn"
                onClick={() => setIsAttendanceModalOpen(false)}
              >
                ❌ Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Show Doubts Modal */}
      {showDoubtModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <h2>Doubts for {selectedEvent}</h2>
            <p>No doubts submitted yet.</p>
            <button 
              className="admin-close-btn"
              onClick={() => setShowDoubtModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Send Notification Modal */}
      {showNotificationModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <h2>Send Notification for {selectedEvent}</h2>
            <textarea 
              placeholder="Enter your notification message..."
              className="admin-notification-input"
            />
            <div className="admin-modal-buttons">
              <button className="admin-send-btn">Send</button>
              <button 
                className="admin-close-btn"
                onClick={() => setShowNotificationModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      </div> {/* Close admin-main-content */}
    </div>
  );
};

export default AdminPanel;