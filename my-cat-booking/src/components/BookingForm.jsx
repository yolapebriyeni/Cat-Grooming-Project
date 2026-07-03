import React from 'react';

export default function BookingForm({ formData, handleChange, handleSubmit }) {
  return (
    <div style={{
      backgroundColor: '#ffffff',
      padding: '24px',
      borderRadius: '16px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      border: '1px solid #f1f5f9',
      height: 'fit-content'
    }}>
      <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1e293b', marginBottom: '16px', borderBottom: '2px solid #f1f5f9', paddingBottom: '8px' }}>
        Form Pendaftaran
      </h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#475569', marginBottom: '4px' }}>Nama Pemilik (Owner) *</label>
          <input type="text" name="ownerName" value={formData.ownerName} onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '0.95rem', boxSizing: 'border-box' }} placeholder="Masukkan nama pemilik" required />
        </div>
        
        <div>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#475569', marginBottom: '4px' }}>No. Telepon *</label>
          <input type="text" name="phone" value={formData.phone} onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '0.95rem', boxSizing: 'border-box' }} placeholder="Contoh: 0812345..." required />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#475569', marginBottom: '4px' }}>Nama Kucing *</label>
            <input type="text" name="catName" value={formData.catName} onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '0.95rem', boxSizing: 'border-box' }} placeholder="Mochi" required />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#475569', marginBottom: '4px' }}>Ras / Breed</label>
            <input type="text" name="breed" value={formData.breed} onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '0.95rem', boxSizing: 'border-box' }} placeholder="Persia / Anggora" />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#475569', marginBottom: '4px' }}>Tanggal Rawat *</label>
            <input type="date" name="date" value={formData.date} onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '0.95rem', color: '#475569', boxSizing: 'border-box' }} required />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#475569', marginBottom: '4px' }}>Jam *</label>
            <input type="time" name="time" value={formData.time} onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '0.95rem', color: '#475569', boxSizing: 'border-box' }} required />
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#475569', marginBottom: '4px' }}>Jenis Perawatan</label>
          <select name="service" value={formData.service} onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '0.95rem', backgroundColor: '#fff', boxSizing: 'border-box' }}>
            <option>Grooming Mandi Sehat</option>
            <option>Grooming Kutu & Jamur</option>
            <option>Potong Rambut (Stylist)</option>
          </select>
        </div>

        {/* Menggunakan Hijau #618D62 */}
        <button type="submit" style={{
          width: '100%',
          backgroundColor: '#618D62',
          color: '#ffffff',
          padding: '12px',
          borderRadius: '8px',
          border: 'none',
          fontWeight: '600',
          fontSize: '1rem',
          cursor: 'pointer',
          marginTop: '8px',
          boxShadow: '0 4px 6px -1px rgba(97, 141, 98, 0.4)'
        }}>
          Simpan Booking
        </button>
      </form>
    </div>
  );
}