-- Insert User (Assuming Role enum USER corresponds to string 'USER')
-- We use INSERT IGNORE to prevent errors if the data already exists upon application restart
INSERT IGNORE INTO users (id, username, email, password, first_name, last_name, role, created_at)
VALUES (1, 'johndoe', 'johndoe@example.com', 'password123', 'John', 'Doe', 'USER', NOW());

-- Insert Portfolio
INSERT IGNORE INTO portfolios (id, title, description, slug, theme, user_id, created_at)
VALUES (1, 'John Doe Portfolio', 'A showcase of my software engineering projects and skills.', 'johndoe-portfolio', 'dark', 1, NOW());

-- Insert Skills
INSERT IGNORE INTO skills (id, name, category, proficiency, portfolio_id, created_at)
VALUES 
(1, 'Java', 'Backend', 90, 1, NOW()),
(2, 'Spring Boot', 'Backend', 85, 1, NOW()),
(3, 'React', 'Frontend', 80, 1, NOW()),
(4, 'MySQL', 'Database', 75, 1, NOW());

-- Insert Projects
INSERT IGNORE INTO projects (id, title, description, image_url, live_url, github_url, sort_order, portfolio_id, created_at)
VALUES
(1, 'Portfolio Forge', 'A platform to build dynamic portfolios', 'http://example.com/forge.png', 'http://live.com', 'http://github.com/johndoe/portfolio-forge', 1, 1, NOW()),
(2, 'E-commerce API', 'RESTful API for an e-commerce platform using Spring Boot', null, null, 'http://github.com/johndoe/ecommerce-api', 2, 1, NOW());

-- Insert Experiences
INSERT IGNORE INTO experiences (id, company, position, start_date, end_date, is_current, description, portfolio_id, created_at)
VALUES
(1, 'Tech Corp', 'Software Engineer', '2020-01-01', '2023-01-01', false, 'Worked on backend microservices using Java and Spring Boot.', 1, NOW()),
(2, 'Startup Inc', 'Senior Software Engineer', '2023-01-02', null, true, 'Leading the backend team and designing scalable architectures.', 1, NOW());
