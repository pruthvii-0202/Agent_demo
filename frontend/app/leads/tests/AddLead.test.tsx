import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import AddLead from '../AddLead';

describe('AddLead Component', () => {
  test('renders the form and submits correctly', async () => {
    render(<AddLead />);

    fireEvent.input(screen.getByPlaceholderText('Enter first name'), { target: { value: 'John' } });
    fireEvent.input(screen.getByPlaceholderText('Enter last name'), { target: { value: 'Doe' } });
    fireEvent.input(screen.getByPlaceholderText('Enter email'), { target: { value: 'john.doe@example.com' } });
    fireEvent.input(screen.getByPlaceholderText('Enter phone number'), { target: { value: '1234567890' } });

    fireEvent.click(screen.getByRole('button', { name: /Add Lead/i }));

    expect(await screen.findByText('Lead successfully added!')).toBeInTheDocument();
  });

  test('shows error message on invalid email', async () => {
    render(<AddLead />);

    fireEvent.input(screen.getByPlaceholderText('Enter first name'), { target: { value: 'John' } });
    fireEvent.input(screen.getByPlaceholderText('Enter last name'), { target: { value: 'Doe' } });
    fireEvent.input(screen.getByPlaceholderText('Enter email'), { target: { value: 'not-an-email' } });

    fireEvent.click(screen.getByRole('button', { name: /Add Lead/i }));

    expect(await screen.findByText('Invalid email format.')).toBeInTheDocument();
  });
});