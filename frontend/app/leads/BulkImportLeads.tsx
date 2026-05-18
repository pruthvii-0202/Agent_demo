import React, { useState } from 'react';
import { Button, Input, Toast, Loader } from '../components/ui';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { api } from '../lib/api';

const schema = z.object({
  file: z.instanceof(File).nonempty({ message: 'Please select a valid file.' })
});

const BulkImportLeads = () => {
  const { register, handleSubmit, watch, setError } = useForm({
    resolver: zodResolver(schema)
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setErrorState] = useState('');

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await api.post('/leads/bulk_import', data);
      setLoading(false);
      setSuccess(true);
    } catch (err) {
      if (err.response) {
        setError(err.response.data.error);
      } else {
        setErrorState('An error occurred during import. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input type='file' {...register('file')} />
      <Button disabled={!watch('file')} loading={loading} type='submit'>
        {loading ? 'Importing...' : 'Import Leads'}
      </Button>
      {success && <Toast message='Leads imported successfully!' />}
      {error && <div>{error}</div>}
    </form>
  );
};

export default BulkImportLeads;