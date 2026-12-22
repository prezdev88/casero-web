-- The audit pagination test needs more than two matching events.
INSERT INTO audit_event (event_type, payload) VALUES
  ('ACTION', '{"type": "SALE"}'),
  ('ACTION', '{"type": "SALE"}'),
  ('ACTION', '{"type": "SALE"}');
