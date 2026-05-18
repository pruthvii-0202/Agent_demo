import React, { useState } from 'react';
import Button from '@/components/ui/Button';
import Alert from '@/components/ui/Alert';
import { toast } from 'react-toastify';
import { fetchWrapper } from '@/lib/api';

const AutoLeadAssignment = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAutoAssign = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchWrapper('/api/v1/leads/auto_assign', { method: 'POST' });
      toast.success("Lead automatically assigned.");
    } catch (error) {
      if (error.message === 'Network timeout') {
        setError("Network issue. Retrying...");
        setTimeout(handleAutoAssign, 1000);
      } else {
        setError("Lead assignment failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Button onClick={handleAutoAssign} disabled={loading}>
        {loading ? 'Assigning...' : 'Auto Assign Lead'}
      </Button>
      {error && <Alert>{error}</Alert>}
    </div>
  );
};

export default AutoLeadAssignment;