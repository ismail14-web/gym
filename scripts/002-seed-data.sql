-- Insert admin user
INSERT INTO users (email, password_hash, role) VALUES 
('admin@gym.com', '$2a$10$rOzJqQZQZQZQZQZQZQZQZu', 'admin');

-- Insert sample coach
INSERT INTO users (email, password_hash, role) VALUES 
('coach@gym.com', '$2a$10$rOzJqQZQZQZQZQZQZQZQZu', 'coach');

-- Insert sample member
INSERT INTO users (email, password_hash, role) VALUES 
('member@gym.com', '$2a$10$rOzJqQZQZQZQZQZQZQZQZu', 'member');

-- Get user IDs for relationships
DO $$
DECLARE
    admin_id UUID;
    coach_id UUID;
    member_id UUID;
BEGIN
    SELECT id INTO admin_id FROM users WHERE email = 'admin@gym.com';
    SELECT id INTO coach_id FROM users WHERE email = 'coach@gym.com';
    SELECT id INTO member_id FROM users WHERE email = 'member@gym.com';
    
    -- Insert coach data
    INSERT INTO coaches (user_id, full_name, phone, hire_date, salary, next_payment_date) VALUES 
    (coach_id, 'John Smith', '+1234567890', '2024-01-01', 3000.00, '2024-12-31');
    
    -- Insert member data
    INSERT INTO members (user_id, full_name, phone, address, age, membership_months, start_date, end_date) VALUES 
    (member_id, 'Mike Johnson', '+1987654321', '123 Main St, City', 25, 3, '2024-10-01', '2024-12-31');
END $$;
