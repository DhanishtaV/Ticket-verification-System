import { useState, useEffect } from 'react';
import { getLedger } from '../services/api';

export default function Dashboard() {
  const [stats, setStats] = useState({ totalTickets: 0, verifiedTickets: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLedger()
      .then(res => {
        const ledger = res.data.ledger || [];
        setStats({
          totalTickets: ledger.length,
          verifiedTickets: ledger.filter(block => block.status === 'verified').length
        });
      })
      .catch(err => console.log('Stats load error:', err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex-center page-container">
        <div className="glass-card p-12 text-center">
          <div className="text-4xl mb-4">📊</div>
          <div>Loading dashboard stats...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-center page-container py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl w-full px-6">
        <div className="glass-card stat-card p-12 hover-lift text-center">
          <div className="text-muted text-xl mb-6">Total Tickets Created</div>
          <div className="text-6xl md:text-7xl font-black gradient-text-success mb-4">
            {stats.totalTickets}
          </div>
          <div className="text-lg opacity-90">Secure blockchain entries</div>
        </div>
        
        <div className="glass-card stat-card p-12 hover-lift text-center">
          <div className="text-muted text-xl mb-6">Tickets Verified</div>
          <div className="text-6xl md:text-7xl font-black gradient-text-primary mb-4">
            {stats.verifiedTickets}
          </div>
          <div className="text-lg opacity-90">{((stats.verifiedTickets/stats.totalTickets)*100 || 0).toFixed(0)}% verified</div>
        </div>
      </div>
    </div>
  );
}
