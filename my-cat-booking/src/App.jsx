import React, { useState, useEffect } from 'react';
import BookingForm from './components/BookingForm';
import BookingList from './components/BookingList';

// Pemanggilan aset gambar dari folder src/assets/cat.jpg
import catLogo from './assets/cat.jpg';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [bookings, setBookings] = useState([]); 
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    ownerName: '',
    phone: '',
    catName: '',
    breed: '',
    date: '',
    time: '',
    service: 'Grooming Mandi Sehat'
  });

  // Jalur Endpoint API Menuju Backend FastAPI
  const API_URL = 'http://127.0.0.1:8000/api/bookings';

 
  // READ DATA DARI MYSQL VIA FASTAPI
 
  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await fetch(API_URL);
      if (response.ok) {
        const data = await response.json();
        setBookings(data);
      }
      setLoading(false);
    } catch (error) {
      console.error("Gagal terhubung ke MySQL Server:", error);
      setLoading(false);
    }
  };

 
  // CREATE DATA LANGSUNG KEDALAM MYSQL VIA FASTAPI
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.ownerName || !formData.catName || !formData.date || !formData.time) {
      alert('Harap lengkapi seluruh kolom wajib.');
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        // Refresh data otomatis agar mengambil struktur ID relasi terbaru dari MySQL
        fetchBookings();
        setActiveTab('antrean'); 
        
        setFormData({
          ownerName: '',
          phone: '',
          catName: '',
          breed: '',
          date: '',
          time: '',
          service: 'Grooming Mandi Sehat'
        });
      } else {
        alert('Gagal memproses pendaftaran ke server.');
      }
    } catch (error) {
      console.error("Terjadi error pada jaringan:", error);
      alert('Koneksi ke backend terputus.');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Operasi Agregasi Data Dinamis dari Database MySQL
  const totalBookings = bookings.length; 
  const antreanMenunggu = bookings.filter(b => b.status === 'pending').length;
  const kucingSelesai = bookings.filter(b => b.status === 'confirmed').length;
  const estimasiMenit = antreanMenunggu * 45;

  const renderTabContent = () => {
    if (loading) {
      return <div style={{ textAlign: 'center', marginTop: '40px', color: '#64748b' }}>Menghubungkan ke database MySQL...</div>;
    }

    switch (activeTab) {
      case 'dashboard':
        return (
          <div style={{ marginTop: '20px' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '24px',
              marginBottom: '32px'
            }}>
              <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ fontSize: '0.875rem', fontWeight: '500', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', lineHeight: '1.2' }}>Total Booking Saya</div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#0f172a', lineHeight: '1' }}>
                  {totalBookings} <span style={{ fontSize: '1.25rem', fontWeight: '500', color: '#475569' }}>Pengajuan</span>
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ fontSize: '0.875rem', fontWeight: '500', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', lineHeight: '1.2' }}>Menunggu Konfirmasi</div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#b45309', lineHeight: '1' }}>
                  {antreanMenunggu} <span style={{ fontSize: '1.25rem', fontWeight: '500', color: '#b45309' }}>Antrean</span>
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ fontSize: '0.875rem', fontWeight: '500', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', lineHeight: '1.2' }}>Kucing Siap Dijemput</div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#15803d', lineHeight: '1' }}>
                  {kucingSelesai} <span style={{ fontSize: '1.25rem', fontWeight: '500', color: '#15803d' }}>Ekor</span>
                </div>
              </div>

              {/* <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ fontSize: '0.875rem', fontWeight: '500', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', lineHeight: '1.2' }}>Estimasi Waktu Tunggu</div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#618D62', lineHeight: '1' }}>
                  {estimasiMenit > 0 ? (
                    <>{estimasiMenit} <span style={{ fontSize: '1.25rem', fontWeight: '500', color: '#618D62' }}>Menit</span></>
                  ) : (
                    <span style={{ fontSize: '1.5rem' }}>Siap Diproses</span>
                  )}
                </div>
              </div> */}
            </div>

            <div style={{ backgroundColor: '#ffffff', padding: '32px', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '40px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a', margin: '0 0 12px 0' }}>
                  Panduan & Ketentuan Perawatan Kucing Anda
                </h3>
                <p style={{ color: '#475569', fontSize: '0.975rem', lineHeight: '1.6', margin: 0 }}>
                  Selamat datang di platform reservasi mandiri <strong>Cat Grooming System</strong>. Silakan isi form pendaftaran untuk menjadwalkan grooming kucing kesayangan Anda. Mohon datang 10 menit sebelum waktu jadwal yang tertera. Status antrean Anda akan berubah secara dinamis dari <span style={{ color: '#b45309', fontWeight: '600' }}>PENDING</span> menjadi <span style={{ color: '#15803d', fontWeight: '600' }}>CONFIRMED</span> setelah tim admin kami memvalidasi slot kuota harian ruang spa.
                </p>
              </div>

              <img src={catLogo} alt="Cat Dashboard Visual" style={{ width: '160px', height: '160px', borderRadius: '16px', objectFit: 'cover', flexShrink: 0, border: '1px solid #e2e8f0' }} />
            </div>
          </div>
        );
      case 'booking':
        return (
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <BookingForm formData={formData} handleChange={handleChange} handleSubmit={handleSubmit} />
          </div>
        );
      case 'antrean':
        return (
          <div style={{ width: '100%' }}>
            <BookingList bookings={bookings} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', fontFamily: '"Inter", system-ui, sans-serif', boxSizing: 'border-box', paddingBottom: '40px' }}>
      <nav style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: '0 20px', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px' }}>
          <div style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e293b' }}>Cat Grooming System</div>
          <div style={{ display: 'flex', gap: '8px', height: '100%', alignItems: 'center' }}>
            {[
              { id: 'dashboard', label: 'Dashboard' },
              { id: 'booking', label: 'Form Booking' },
              { id: 'antrean', label: 'Jadwal Antrean' }
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{ padding: '8px 16px', borderRadius: '6px', border: 'none', fontSize: '0.9rem', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s', backgroundColor: isActive ? '#618D62' : 'transparent', color: isActive ? '#ffffff' : '#64748b' }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <main style={{ maxWidth: '1200px', margin: '40px auto 0 auto', padding: '0 20px', boxSizing: 'border-box' }}>
        {renderTabContent()}
      </main>
    </div>
  );
}