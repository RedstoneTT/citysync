-- CitySync Sample Data Seed Script
-- This script populates the database with sample data for testing

-- Sample Users
INSERT INTO users (id, email, name, phone, role) VALUES 
('550e8400-e29b-41d4-a716-446655440001', 'cremecotta@gmail.com', 'สมชาย ใจดี', '081-234-5678', 'user'),
('550e8400-e29b-41d4-a716-446655440002', 'somsak@example.com', 'สมศักดิ์ รักดี', '082-345-6789', 'user'),
('550e8400-e29b-41d4-a716-446655440003', 'malee@example.com', 'มาลี สุขใจ', '083-456-7890', 'user'),
('550e8400-e29b-41d4-a716-446655440004', 'admin@citysync.com', 'ผู้ดูแลระบบ', '084-567-8901', 'admin')
ON CONFLICT (email) DO NOTHING;

-- Get category IDs for reference
-- Note: These should match the categories inserted in schema.sql

-- Sample Items
INSERT INTO items (id, user_id, title, description, category_id, condition, location, image_url, status) VALUES 
('750e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 'ไขควงแบตเตอรี่ 18V', 'ไขควง Makita รุ่น 18V พร้อมแบตเตอรี่ 2 ก้อน และชาร์จเจอร์ ใช้งานได้ดี เหมาะสำหรับงานประดิษฐ์หรือซ่อมบำรุง', 
 (SELECT id FROM categories WHERE name = 'Tools'), 'good', 'บางกะปิ', 'https://via.placeholder.com/300x200/4CAF50/FFFFFF?text=Drill', 'available'),

('750e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440001', 'กล้อง Canon EOS M50', 'กล้องมิลเลอร์เลส Canon EOS M50 พร้อมเลนส์ 15-45mm สภาพดี เหมาะสำหรับถ่ายภาพท่องเที่ยว', 
 (SELECT id FROM categories WHERE name = 'Electronics'), 'excellent', 'สุขุมวิท', 'https://via.placeholder.com/300x200/2196F3/FFFFFF?text=Camera', 'available'),

('750e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440002', 'เต็นท์ 2 คน', 'เต็นท์สำหรับค่าย 2 คน กันน้ำได้ น้ำหนักเบา พกพาสะดวก เหมาะสำหรับไปเที่ยวป่าหรือทะเล', 
 (SELECT id FROM categories WHERE name = 'Sports Equipment'), 'good', 'ลาดพร้าว', 'https://via.placeholder.com/300x200/FF9800/FFFFFF?text=Tent', 'borrowed'),

('750e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440002', 'หนังสือ Clean Code', 'หนังสือ Clean Code ฉบับภาษาไทย สภาพดีมาก เหมาะสำหรับโปรแกรมเมอร์ที่ต้องการพัฒนาทักษะ', 
 (SELECT id FROM categories WHERE name = 'Books'), 'excellent', 'อ่อนนุช', 'https://via.placeholder.com/300x200/9C27B0/FFFFFF?text=Book', 'available'),

('750e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440003', 'เครื่องปั่นน้ำ Vitamix', 'เครื่องปั่นน้ำ Vitamix กำลังสูง สามารถปั่นน้ำผัก น้ำผลไม้ และทำขนมได้ สภาพดี', 
 (SELECT id FROM categories WHERE name = 'Kitchen Items'), 'good', 'พระราม 9', 'https://via.placeholder.com/300x200/E91E63/FFFFFF?text=Blender', 'available'),

('750e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440003', 'โต๊ะทำงานไม้สน', 'โต๊ะทำงานขนาด 120x60cm ทำจากไม้สนคุณภาพดี สภาพสวยงาม เหมาะสำหรับ WFH', 
 (SELECT id FROM categories WHERE name = 'Furniture'), 'fair', 'รัชดา', 'https://via.placeholder.com/300x200/795548/FFFFFF?text=Desk', 'available'),

('750e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440001', 'จักรยานเสือภูเขา', 'จักรยานเสือภูเขา 21 สปีด สภาพดี พร้อมอุปกรณ์ครบครัน เหมาะสำหรับออกกำลังกาย', 
 (SELECT id FROM categories WHERE name = 'Sports Equipment'), 'good', 'บางนา', 'https://via.placeholder.com/300x200/607D8B/FFFFFF?text=Bike', 'available'),

('750e8400-e29b-41d4-a716-446655440008', '550e8400-e29b-41d4-a716-446655440004', 'โปรเจคเตอร์ BenQ', 'โปรเจคเตอร์ BenQ ความละเอียด 1080p สภาพดี เหมาะสำหรับดูหนังหรือนำเสนองาน', 
 (SELECT id FROM categories WHERE name = 'Electronics'), 'excellent', 'สีลม', 'https://via.placeholder.com/300x200/3F51B5/FFFFFF?text=Projector', 'available')
ON CONFLICT DO NOTHING;

-- Sample Borrow Requests
INSERT INTO borrow_requests (id, item_id, borrower_id, start_date, end_date, status) VALUES 
('850e8400-e29b-41d4-a716-446655440001', '750e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440001', '2024-03-01', '2024-03-03', 'approved'),
('850e8400-e29b-41d4-a716-446655440002', '750e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440003', '2024-03-05', '2024-03-07', 'pending'),
('850e8400-e29b-41d4-a716-446655440003', '750e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440002', '2024-03-10', '2024-03-12', 'pending')
ON CONFLICT DO NOTHING;

-- Sample Reviews
INSERT INTO reviews (id, reviewer_id, reviewed_user_id, item_id, rating, comment) VALUES 
('950e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440002', '750e8400-e29b-41d4-a716-446655440003', 5, 'เต็นท์สวยมาก ใช้งานง่าย กันน้ำดีเยี่ยม ขอบคุณมากครับ'),
('950e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440001', '750e8400-e29b-41d4-a716-446655440001', 4, 'ไขควงใช้ดี แบตเตอรี่ทน แต่ชาร์จเจอร์นิดหน่อย')
ON CONFLICT DO NOTHING;

-- Sample Notifications
INSERT INTO notifications (id, user_id, message, type, is_read) VALUES 
('a50e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440002', 'มีคำขอยืมเต็นท์ 2 คน รอการอนุมัติ', 'info', false),
('a50e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440001', 'คำขอยืมเต็นท์ของคุณได้รับการอนุมัติแล้ว', 'success', false),
('a50e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440003', 'มีคำขอยืมไขควงแบตเตอรี่ 18V รอการอนุมัติ', 'info', false)
ON CONFLICT DO NOTHING;
