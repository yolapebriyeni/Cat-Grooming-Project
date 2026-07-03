import React from 'react';

export default function DashboardMetrics({ bookings }) {
  // Menghitung total antrean
  const totalBookings = bookings.length;

  // Menghitung jumlah status berdasarkan ENUM database
  const pendingCount = bookings.filter(b => b.status === 'pending').length;
  const confirmedCount = bookings.filter(b => b.status === 'confirmed').length;

  // Simulasi perhitungan estimasi pendapatan (Misal: 100.000 per perawatan)
  const hargaPerawatan = 100000;
  const estimasiPendapatan = confirmedCount * hargaPerawatan;

  // Format rupiah sederhana
  const formatRupiah = (angka) => {
    return 'Rp ' + angka.toLocaleString('id-ID');
  };

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '20px',
      marginBottom: '32px'
    }}>
      {/* Card 1: Total Registrasi */}
      <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <div style={{ fontSize: '0.875rem', fontWeight: '500', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Registrasi</div>
        <div style={{ fontSize: '2rem', fontWeight: '700', color: '#0f172a', marginTop: '8px' }}>{totalBookings} Data</div>
      </div>

      {/* Card 2: Status Pending */}
      <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <div style={{ fontSize: '0.875rem', fontWeight: '500', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Menunggu Konfirmasi</div>
        <div style={{ fontSize: '2rem', fontWeight: '700', color: '#b45309', marginTop: '8px' }}>{pendingCount} Antrean</div>
      </div>

      {/* Card 3: Status Confirmed */}
      <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <div style={{ fontSize: '0.875rem', fontWeight: '500', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Dikonfirmasi</div>
        <div style={{ fontSize: '2rem', fontWeight: '700', color: '#15803d', marginTop: '8px' }}>{confirmedCount} Slot</div>
      </div>

      {/* Card 4: Estimasi Pendapatan */}
      <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <div style={{ fontSize: '0.875rem', fontWeight: '500', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Estimasi Omzet</div>
        <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#4f46e5', marginTop: '12px' }}>{formatRupiah(estimasiPendapatan)}</div>
      </div>
    </div>
  );
}