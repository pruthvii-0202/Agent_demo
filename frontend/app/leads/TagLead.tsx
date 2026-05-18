import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Select, Toast } from '@/components/ui';
import { fetchTagLead } from '@/lib/api';

const tagSchema = z.object({
  tag: z.enum(['Hot', 'Warm', 'Cold']).nonempty().trim().refine(val => val !== '', {
    message: 'Please select a tag'
  })
});

const TagLead = ({ leadId }) => {
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const { register, handleSubmit, formState: { errors }, setValue } = useForm({
    resolver: zodResolver(tagSchema)
  });

  const onSubmit = async ({ tag }) => {
    try {
      await fetchTagLead({ lead_id: leadId, tag });
      setSuccessMessage('Lead tagged successfully!');
    } catch (error) {
      setErrorMessage(error.message || 'Failed to tag lead. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Select label="Lead Tag" {...register('tag')}>
        <option value="">Select tag</option>
        <option value="Hot">Hot</option>
        <option value="Warm">Warm</option>
        <option value="Cold">Cold</option>
      </Select>
      <Button type="submit">Save</Button>
      {errors.tag && <span>{errors.tag.message}</span>}
      {successMessage && <Toast message={successMessage} />}
      {errorMessage && <Toast message={errorMessage} />}
    </form>
  );
};

export default TagLead;