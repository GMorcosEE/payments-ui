'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

interface Payment {
  id: string;
  idempotency_key: string;
  account_id: string;
  amount: string;
  currency: string;
  status: string;
  description: string;
  created_at: string;
  updated_at: string;
}

interface Reconciliation {
  id: string;
  status: string;
  matched: boolean;
  discrepancy_amount: string | null;
  notes: string;
  created_at: string;
}

interface PaymentDetails {
  payment: Payment;
  reconciliation: Reconciliation | null;
}

export default function PaymentDetail() {
  const params = useParams();
  const id = params.id as string;
  const [data, setData] = useState<PaymentDetails | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchPayment = async () => {
    try {
      const res = await fetch(`${API_URL}/payments/${id}`);
      if (res.ok) {
        const paymentData = await res.json();
        setData(paymentData);
      }
    } catch (err) {
      console.error('Failed to fetch payment:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayment();
    const interval = setInterval(fetchPayment, 2000);
    return () => clearInterval(interval);
  }, [id]);

  if (loading) {
    return <div>Loading payment details...</div>;
  }

  if (!data) {
    return <div>Payment not found</div>;
  }

  const { payment, reconciliation } = data;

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

      <div style={{ display: 'grid', gap: '24px' }}>
        <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <h2 style={{ marginTop: 0, fontSize: '24px', marginBottom: '20px' }}>Payment Details</h2>
          <div style={{ display: 'grid', gap: '16px' }}>
            <div>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Payment ID</div>
              <div style={{ fontFamily: 'monospace', fontSize: '14px' }}>{payment.id}</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Account ID</div>
              <div style={{ fontSize: '16px', fontWeight: '500' }}>{payment.account_id}</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Amount</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
                ${parseFloat(payment.amount).toFixed(2)} {payment.currency}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Status</div>
              <div>
                <span
                  style={{
                    padding: '6px 16px',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontWeight: '500',
                    backgroundColor: payment.status === 'completed' ? '#dcfce7' : payment.status === 'pending' ? '#fef3c7' : '#fee2e2',
                    color: payment.status === 'completed' ? '#166534' : payment.status === 'pending' ? '#92400e' : '#991b1b',
                  }}
                >
                  {payment.status}
                </span>
              </div>
            </div>
            {payment.description && (
              <div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Description</div>
                <div>{payment.description}</div>
              </div>
            )}
            <div>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Created</div>
              <div>{new Date(payment.created_at).toLocaleString()}</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Last Updated</div>
              <div>{new Date(payment.updated_at).toLocaleString()}</div>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <h2 style={{ marginTop: 0, fontSize: '24px', marginBottom: '20px' }}>Reconciliation Status</h2>
          {reconciliation ? (
            <div style={{ display: 'grid', gap: '16px' }}>
              <div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Status</div>
                <div>
                  <span
                    style={{
                      padding: '6px 16px',
                      borderRadius: '12px',
                      fontSize: '14px',
                      fontWeight: '500',
                      backgroundColor: reconciliation.matched ? '#dcfce7' : '#fee2e2',
                      color: reconciliation.matched ? '#166534' : '#991b1b',
                    }}
                  >
                    {reconciliation.status}
                  </span>
                </div>
              </div>
              <div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Matched</div>
                <div style={{ fontSize: '16px', fontWeight: '500' }}>
                  {reconciliation.matched ? '✅ Yes' : '❌ No'}
                </div>
              </div>
              {reconciliation.discrepancy_amount && (
                <div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Discrepancy Amount</div>
                  <div style={{ fontSize: '16px', fontWeight: '500', color: '#ef4444' }}>
                    ${parseFloat(reconciliation.discrepancy_amount).toFixed(2)}
                  </div>
                </div>
              )}
              <div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Notes</div>
                <div>{reconciliation.notes}</div>
              </div>
              <div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Reconciled At</div>
                <div>{new Date(reconciliation.created_at).toLocaleString()}</div>
              </div>
            </div>
          ) : (
            <div style={{ padding: '20px', backgroundColor: '#fef3c7', borderRadius: '4px', color: '#92400e' }}>
              Reconciliation pending...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
