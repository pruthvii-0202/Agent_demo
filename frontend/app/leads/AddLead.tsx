'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button, Input, Toast } from '../../components/ui';

const leadSchema = z.object({
  first_name: z.string().min(1, { message: 'First name is required.' }),
  last_name: z.string().min(1, { message: 'Last name is required.' }),
  email: z.string().email({ message: 'Invalid email format.' }),
  phone_number: z.string().min(1, { message: 'Phone number is required.' })
});

const AddLead = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(leadSchema)
  });

  const [toastMessage, setToastMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const onSubmit = async (data) => {
    try {
      const res = await fetch('/api/v1/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (!res.ok) throw new Error('Network response was not ok');

      const lead = await res.json();
      setToastMessage('Lead successfully added!');
      // reset form here if needed
    } catch (err) {
      setErrorMessage('There was an issue adding the lead, please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input {...register('first_name')} placeholder='Enter first name' />
      <p>{errors.first_name?.message}</p>
      <Input {...register('last_name')} placeholder='Enter last name' />
      <p>{errors.last_name?.message}</p>
      <Input {...register('email')} type='email' placeholder='Enter email' />
      <p>{errors.email?.message}</p>
      <Input {...register('phone_number')} placeholder='Enter phone number' />
      <p>{errors.phone_number?.message}</p>
      <Button type='submit' disabled={isSubmitting}>Add Lead</Button>
      {toastMessage && <Toast>{toastMessage}</Toast>}
      {errorMessage && <Toast error>{errorMessage}</Toast>}
    </form>
  );
};

export default AddLead;