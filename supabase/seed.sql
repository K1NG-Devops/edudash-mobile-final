-- EduDash Pro Mobile - Database Seed Data
-- This file contains initial data for the application

-- Insert lesson categories
INSERT INTO lesson_categories (id, name, description, color, color_theme, icon_name) VALUES
  ('cat_science', 'Science', 'Science and nature exploration', '#4CAF50', 'green', 'science'),
  ('cat_math', 'Mathematics', 'Number concepts and math skills', '#2196F3', 'blue', 'calculate'),
  ('cat_art', 'Art & Creativity', 'Creative expression and art projects', '#FF9800', 'orange', 'palette'),
  ('cat_literacy', 'Literacy', 'Reading, writing, and language skills', '#9C27B0', 'purple', 'book'),
  ('cat_social', 'Social Skills', 'Social and emotional development', '#F44336', 'red', 'people'),
  ('cat_motor', 'Motor Skills', 'Physical development and coordination', '#795548', 'brown', 'fitness')
ON CONFLICT (id) DO NOTHING;

-- Note: Additional seed data should be added here as needed
-- This includes default age groups, sample lessons, etc.
