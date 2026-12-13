CREATE TABLE jobs (
    id SERIAL PRIMARY KEY, 
    developer_title TEXT NOT NULL,
    project_title TEXT NOT NULL,  
    project_description TEXT NOT NULL,
    github_url TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'In-progress' 
    CHECK (status IN ('In-progress' 'Completed'))
);

INSERT INTO jobs (id, developer_title, project_title, project_description, github_url, status) 
VALUES 
('Bandit', 'Backend Developer', 'Scratchpost Tracker API', 'This tracker tracks all scratchposts in the country.', '', 'Complete'),

('Jinx','Frontend Developer', 'Sardine Fishing', 'Practice your sardine fishing using this game.', '', 'Complete'),

('Eugine G','Fullstack Developer', 'Cool Lasers', 'Product website that sells cool lasers.', '', 'In_progress'),

('Murphy','Fullstack Developer', 'Murphys Paw Balm', 'Product that keeps your toes-beans clean.', '', 'In_progress');
SELECT * FROM jobs;

