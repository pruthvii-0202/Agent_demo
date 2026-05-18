import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Toast } from '@/components/ui/Toast';
import { Alert } from '@/components/ui/Alert';
import { fetcher } from '@/lib/api';

const ColdLeadRedistribution: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleRedistributeLeads = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetcher('/api/v1/leads/cold_lead_redistribution', { method: 'POST' });
      if (!response.ok) {
        throw new Error('Lead redistribution encountered an error.');
      }
      setSuccess(true);
    } catch (err) {
      if (err.message.includes('Network timeout')) {
        setError('Network timeout. Retrying...');
        setTimeout(handleRedistributeLeads, 1000);
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Button onClick={handleRedistributeLeads} disabled={loading}>
        {loading ? 'Redistributing...' : 'Redistribute Cold Leads'}
      </Button>
      {error && <Alert>{error}</Alert>}
      {success && <Toast>Cold leads have been successfully redistributed.</Toast>}
    </div>
  );
};
export default ColdLeadRedistribution;