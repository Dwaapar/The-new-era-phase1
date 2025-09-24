/*
  # Seed Demo Data for MVP

  1. Demo Data
    - Sample automation service
    - Sample workflow
    - Sample digital asset
    - Sample AI agent
    - Sample affiliate link
    - Sample decision guide
    - Sample productivity tools

  2. Notes
    - This creates demo content for immediate testing
    - Uses placeholder user IDs that will be replaced with real users
*/

-- Insert demo productivity tools (these don't need user ownership)
INSERT INTO productivity_tools (name, description, category, active) VALUES
  ('URL Summarizer', 'Extract and summarize content from any URL', 'Content', true),
  ('QR Code Generator', 'Generate QR codes for any text or URL', 'Utility', true),
  ('Hash Generator', 'Generate MD5, SHA1, SHA256 hashes', 'Security', true),
  ('Password Generator', 'Create secure random passwords', 'Security', true),
  ('Color Palette Generator', 'Generate beautiful color palettes', 'Design', true),
  ('Text Case Converter', 'Convert text between different cases', 'Text', true),
  ('Unit Converter', 'Convert between different units', 'Utility', true)
ON CONFLICT DO NOTHING;

-- Note: User-specific demo data will be created when users sign up
-- The application will handle creating sample data for each new user