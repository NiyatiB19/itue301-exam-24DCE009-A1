import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;
const NEXT_STATUS = {
  booked: 'checked-in',
  'checked-in': 'in-consultation',
  'in-consultation': 'completed',
};

function DoctorPanel() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [apptRes, docRes] = await Promise.all([
          axios.get(`${API_URL}/appointments`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get(`${API_URL}/doctors`),
        ]);
        setAppointments(apptRes.data.appointments || []);
        setDoctors(docRes.data.doctors || []);
      } catch (err) {
        if (err.response?.status === 401) {
          logout();
          navigate('/');
          return;
        }
        setError('Unable to load doctor panel data.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token, logout, navigate]);

  const handleAdvanceStatus = async (id) => {
    try {
      const res = await axios.patch(
        `${API_URL}/appointments/${id}/status`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const updated = res.data.appointment;
      setAppointments((prev) =>
        prev.map((item) => (item._id === updated._id ? { ...item, status: updated.status } : item))
      );
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  const handleToggleAvailability = async (doctorId) => {
    try {
      const res = await axios.patch(
        `${API_URL}/doctors/${doctorId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const updated = res.data.doctor;
      setDoctors((prev) =>
        prev.map((doc) => (doc._id === updated._id ? updated : doc))
      );
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to toggle availability');
    }
  };

  return (
    <main className="page-card">
      <h1>Doctor Panel</h1>
      {loading && <p>Loading doctor tools…</p>}
      {error && <p className="alert-error">{error}</p>}

      {!loading && !error && (
        <>
          <section style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.15rem', marginBottom: '0.75rem', color: '#1e3a8a' }}>
              Appointment Status Updates
            </h2>
            {appointments.length === 0 ? (
              <p>No appointments found.</p>
            ) : (
              <div className="cards-grid">
                {appointments.map((appt) => {
                  const next = NEXT_STATUS[appt.status];
                  return (
                    <div key={appt._id} className="appointment-card">
                      <div className="card-header">
                        <span className="appointment-no">#{appt.appointmentNo}</span>
                        <span className="status-pill" style={{ backgroundColor: '#1e3a8a' }}>
                          {appt.status}
                        </span>
                      </div>
                      <div className="card-body">
                        <p>
                          <strong>Patient:</strong> {appt.patientId?.name || 'Patient'}
                        </p>
                        <p>
                          <strong>Doctor:</strong> {appt.doctorId?.name || 'Doctor'}
                        </p>
                        <p>
                          <strong>Slot:</strong> {appt.timeSlot} ({appt.visitType})
                        </p>
                      </div>
                      {next && (
                        <div className="card-footer">
                          <button
                            type="button"
                            className="btn-primary"
                            onClick={() => handleAdvanceStatus(appt._id)}
                          >
                            Move to {next}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <section>
            <h2 style={{ fontSize: '1.15rem', marginBottom: '0.75rem', color: '#1e3a8a' }}>
              Doctor Availability
            </h2>
            <div className="cards-grid">
              {doctors.map((doc) => (
                <div key={doc._id} className="appointment-card">
                  <div className="card-header">
                    <span className="appointment-no">{doc.name}</span>
                    <span
                      className="status-pill"
                      style={{ backgroundColor: doc.isAvailable ? '#16a34a' : '#6b7280' }}
                    >
                      {doc.isAvailable ? 'Available' : 'Unavailable'}
                    </span>
                  </div>
                  <div className="card-body">
                    <p>{doc.specialization}</p>
                    <p>Fee: ₹{doc.consultationFee}</p>
                  </div>
                  <div className="card-footer">
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => handleToggleAvailability(doc._id)}
                    >
                      Toggle Availability
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}

export default DoctorPanel;
