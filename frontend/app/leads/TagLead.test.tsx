import { render, screen, fireEvent } from '@testing-library/react';
import TagLead from './TagLead';
import { fetchTagLead } from '@/lib/api';
import { jest } from '@jest/globals';

jest.mock('@/lib/api');

describe('TagLead Component', () => {
  it('renders correctly', () => {
    render(<TagLead leadId="123e4567-e89b-12d3-a456-426614174000" />);
    expect(screen.getByLabelText(/Lead Tag/i)).toBeInTheDocument();
  });

  it('displays success message on successful tagging', async () => {
    fetchTagLead.mockResolvedValue({ success: true, message: 'Lead tagged successfully!' });
    render(<TagLead leadId="123e4567-e89b-12d3-a456-426614174000" />);

    fireEvent.change(screen.getByLabelText(/Lead Tag/i), { target: { value: 'Hot' } });
    fireEvent.click(screen.getByText(/Save/i));

    expect(await screen.findByText(/Lead tagged successfully!/i)).toBeInTheDocument();
  });

  it('displays error message on invalid tag', async () => {
    render(<TagLead leadId="123e4567-e89b-12d3-a456-426614174000" />);

    fireEvent.click(screen.getByText(/Save/i));
    expect(await screen.findByText(/Please select a tag/i)).toBeInTheDocument();
  });
});