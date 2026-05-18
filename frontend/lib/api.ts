export const fetchTagLead = async ({ lead_id, tag }) => {
  const response = await fetch('/api/v1/leads/tag', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ lead_id, tag })
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message);
  }
  return await response.json();
};