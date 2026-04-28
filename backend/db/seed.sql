USE interview_management;

INSERT INTO jobs (title, description, department, status) VALUES
('Senior Frontend Engineer', 'Build and maintain React-based web applications.', 'Engineering', 'open'),
('Product Manager', 'Drive product strategy and roadmap.', 'Product', 'open'),
('Data Analyst', 'Analyze business data and provide insights.', 'Analytics', 'on_hold'),
('DevOps Engineer', 'Manage CI/CD pipelines and cloud infrastructure.', 'Engineering', 'closed');

INSERT INTO candidates (name, email, phone, resume_link, job_id) VALUES
('Alice Johnson', 'alice@example.com', '555-0101', 'https://example.com/resume/alice', 1),
('Bob Smith', 'bob@example.com', '555-0102', 'https://example.com/resume/bob', 1),
('Carol Williams', 'carol@example.com', '555-0103', NULL, 2),
('David Brown', 'david@example.com', '555-0104', 'https://example.com/resume/david', 3);

INSERT INTO interviews (candidate_id, job_id, scheduled_at, interviewer_name, type, status, notes) VALUES
(1, 1, DATE_ADD(NOW(), INTERVAL 2 DAY), 'Jane Doe', 'video', 'scheduled', NULL),
(2, 1, DATE_ADD(NOW(), INTERVAL 3 DAY), 'John Smith', 'phone', 'scheduled', NULL),
(3, 2, DATE_SUB(NOW(), INTERVAL 1 DAY), 'Emily Clark', 'onsite', 'completed', 'Strong communication skills.'),
(4, 3, DATE_SUB(NOW(), INTERVAL 5 DAY), 'Mike Davis', 'video', 'completed', 'Good analytical background.');

INSERT INTO feedback (interview_id, rating, notes, recommendation, submitted_by) VALUES
(3, 4, 'Carol demonstrated strong product thinking. Would recommend moving forward.', 'hire', 'Emily Clark'),
(4, 3, 'David has solid fundamentals but needs more experience with large datasets.', 'hold', 'Mike Davis');
