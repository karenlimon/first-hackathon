create table jobs (
    id SERIAL PRIMARY KEY, 
    developer-title TEXT NOT NULL
    project-title TEXT NOT NULL  
    description TEXT NOT NULL
    github-url TEXT NOT NULL
    status TEXT NOT NULL 
)
INSERT INTO jobs (id, developer-title, project-title, project-description, github-url, status) VALUES ('Bandit', 'Backend Developer', 'Scratchpost Tracker API', 'This tracker tracks all scratchposts in the country.', '', 'Complete');
SELECT * FROM jobs;
INSERT INTO jobs (id, developer-title, project-title, project-description, github-url, status) VALUES ('Jinx','Frontend Developer', 'Sardine Fishing', 'Practice your sardine fishing using this game.', '', 'Complete');
SELECT * FROM jobs;
INSERT INTO jobs (id, developer-title, project-title, project-description, github-url, status) VALUES ('Eugine G','Fullstack Developer', 'Cool Lasers', '', '', '');
SELECT * FROM jobs;
INSERT INTO jobs (id, developer-title, project-title, project-description, github-url, status) VALUES ('Murphy','Fullstack', '', '', '', ''); 
SELECT * FROM jobs;

