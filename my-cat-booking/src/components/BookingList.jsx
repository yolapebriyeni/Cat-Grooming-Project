import React from 'react';

export default function BookingList({ bookings }) {
  return (
    <div style={{
      backgroundColor: '#ffffff',
      padding: '24px',
      borderRadius: '16px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      border: '1px solid #f1f5f9',
      overflowX: 'auto'
    }}>
      <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1e293b', marginBottom: '16px', borderBottom: '2px solid #f1f5f9', paddingBottom: '8px' }}>
        Daftar Antrean Perawatan
      </h2>

      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
        <thead>
          <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
            <th style={{ padding: '12px 16px', color: '#64748b', fontWeight: '600' }}>Pemilik & Kucing</th>
            <th style={{ padding: '12px 16px', color: '#64748b', fontWeight: '600' }}>Jadwal</th>
            <th style={{ padding: '12px 16px', color: '#64748b', fontWeight: '600' }}>Layanan</th>
            <th style={{ padding: '12px 16px', color: '#64748b', fontWeight: '600' }}>Status DB</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
              <td style={{ padding: '16px' }}>
                <div style={{ fontWeight: '600', color: '#0f172a' }}>{booking.ownerName}</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '6px' }}>Telp: {booking.phone}</div>
                <div style={{
                  display: 'inline-block',
                  backgroundColor: '#ffedd5',
                  color: '#9a3412',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  padding: '2px 8px',
                  borderRadius: '6px'
                }}>
                  Kucing: {booking.catName} ({booking.breed || 'Campuran'})
                </div>
              </td>
              
              <td style={{ padding: '16px', color: '#334155' }}>
                <div style={{ fontWeight: '500' }}>{booking.date}</div>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{booking.time} WIB</div>
              </td>
              
              <td style={{ padding: '16px' }}>
                <span style={{ fontWeight: '500', color: '#1e293b', backgroundColor: '#f1f5f9', padding: '4px 8px', borderRadius: '6px' }}>
                  {booking.service}
                </span>
              </td>
              
              <td style={{ padding: '16px' }}>
                <span style={{
                  padding: '4px 10px',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  borderRadius: '9999px',
                  textTransform: 'uppercase',
                  backgroundColor: booking.status === 'confirmed' ? '#dcfce7' : '#fef9c3',
                  color: booking.status === 'confirmed' ? '#15803d' : '#854d0e'
                }}>
                  {booking.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}