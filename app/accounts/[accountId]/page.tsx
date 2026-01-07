'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

interface Balance {
  accountId: string;
  balance: string;
  currency: string;
}

export default function AccountBalance() {
  const params = useParams();
  const accountId = params.accountId as string;
  const [balance, setBalance] = useState<Balance | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchBalance = async () => {
    try {
      const res = await fetch(`${API_URL}/accounts/${accountId}/balance`);
      if (res.ok) {
        const data = await res.json();
        setBalance(data);
      }
    } catch (err) {
      console.error('Failed to fetch balance:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBalance();
    const interval = setInterval(fetchBalance, 2000);
    return () => clearInterval(interval);
  }, [accountId]);

  if (loading) {
    return <div>Loading account balance...</div>;
  }

  if (!balance) {
    return <div>Account not found</div>;
  }

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <Link
          href="/"
          style={{
            color: '#3b82f6',
            textDecoration: 'none',
            fontWeight: '500',
          }}
        >
          ← Back to Payments
        </Link>
      </div>

      <div style={{ backgroundColor: 'white', padding: '32px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <h2 style={{ marginTop: 0, fontSize: '24px', marginBottom: '32px' }}>Account Balance</h2>
        <div style={{ display: 'grid', gap: '24px' }}>
          <div>
            <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>Account ID</div>
            <div style={{ fontSize: '20px', fontWeight: '600' }}>{balance.accountId}</div>
          </div>
          <div>
            <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>Current Balance</div>
            <div style={{ fontSize: '48px', fontWeight: 'bold', color: '#1f2937' }}>
              ${parseFloat(balance.balance).toFixed(2)}
            </div>
            <div style={{ fontSize: '16px', color: '#6b7280', marginTop: '4px' }}>{balance.currency}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
