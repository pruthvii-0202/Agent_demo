CREATE TABLE auto_lead_assignment (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  lead_id uuid NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  agent_id uuid NOT NULL REFERENCES agents(id) ON DELETE CASCADE,
  assigned_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_agent_id ON auto_lead_assignment(agent_id);
CREATE INDEX idx_lead_id ON auto_lead_assignment(lead_id);

CREATE OR REPLACE FUNCTION update_timestamp() RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_auto_lead_assignment_updated_at
BEFORE UPDATE ON auto_lead_assignment
FOR EACH ROW EXECUTE PROCEDURE update_timestamp();