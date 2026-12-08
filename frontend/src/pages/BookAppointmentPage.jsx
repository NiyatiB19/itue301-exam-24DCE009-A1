import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;
const TIME_SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30'];

function BookAppointmentPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);

  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('09:00');
  const [visitType, setVisitType] = useState('in-person');

  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get(`${API_URL}/doctors`);
        const list = res.data.doctors || [];
        setDoctors(list);
        const firstAvailable = list.find((d) => d.isAvailable) || list[0];
        if (firstAvailable) {
          setDoctorId(firstAvailable._id);
        }
      } catch (err) {
        setErrorMsg('Failed to load doctors list.');
      } finally {
        setLoadingDoctors(false);
      }
    };

    fetchDoctors();
  }, []);

  // Derived during render (not stored in a separate state variable)
  const selectedDoctor = doctors.find((d) => d._id === doctorId);
  const payableFee = selectedDoctor
    ? visitType === 'video'
      ? Math.round(selectedDoctor.consultationFee * 0.8)
      : selectedDoctor.consultationFee
    : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');
    setSubmitting(true);

    try {
      const res = await axios.post(
        `${API_URL}/appointments`,
        { doctorId, date, timeSlot, visitType },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccessMsg(
        `Appointment booked successfully! Appointment No: ${res.data.appointment.appointmentNo}`
      );
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        navigate('/');
        return;
      }
      setErrorMsg(err.response?.data?.message || 'Could not book appointment.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page-card" style={{ maxWidth: '540px', margin: '0 auto' }}>
      <h1>Book Appointment</h1>

      {loadingDoctors ? (
        <p>Loading doctors...</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="doctor">Doctor</label>
            <select
              id="doctor"
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              required
            >
              {doctors.map((doc) => (
                <option key={doc._id} value={doc._id}>
                  {doc.name} — {doc.specialization} (₹{doc.consultationFee})
                  {!doc.isAvailable ? ' [Unavailable]' : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="timeSlot">Time Slot</label>
            <select
              id="timeSlot"
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              required
            >
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="visitType">Visit Type</label>
            <select
              id="visitType"
              value={visitType}
              onChange={(e) => setVisitType(e.target.value)}
            >
              <option value="in-person">In-Person</option>
              <option value="video">Video (20% off)</option>
            </select>
          </div>

          <p className="fee-preview">Payable fee: ₹{payableFee}</p>

          <button type="submit" className="btn-primary" disabled={submitting || !doctorId}>
            {submitting ? 'Booking...' : 'Book Appointment'}
          </button>
        </form>
      )}

      {successMsg && <p className="alert-success">{successMsg}</p>}
      {errorMsg && <p className="alert-error">{errorMsg}</p>}
    </main>
  );
}

export default BookAppointmentPage;
