-- MGNREGA Dashboard Database Schema

CREATE TABLE IF NOT EXISTS districts (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    name_hindi VARCHAR(100),
    job_cards INTEGER,
    active_workers INTEGER,
    avg_days DECIMAL(5,2),
    total_expenditure BIGINT,
    sc_workers INTEGER,
    st_workers INTEGER,
    women_workers INTEGER,
    works_completed INTEGER,
    works_ongoing INTEGER,
    rank INTEGER,
    wages_spent BIGINT,
    materials_spent BIGINT,
    admin_spent BIGINT,
    data JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data for 10 UP districts
INSERT INTO districts (name, name_hindi, job_cards, active_workers, avg_days, total_expenditure, sc_workers, st_workers, women_workers, works_completed, works_ongoing, rank, wages_spent, materials_spent, admin_spent, data) VALUES
('Lucknow', '[translate:लखनऊ]', 125000, 82000, 45, 8560000000, 21000, 15000, 48000, 1245, 87, 23, 7210000000, 1150000000, 200000000, 
'{"monthlyData": [{"month": "Apr", "personDays": 320000}, {"month": "May", "personDays": 380000}, {"month": "Jun", "personDays": 450000}, {"month": "Jul", "personDays": 520000}, {"month": "Aug", "personDays": 480000}, {"month": "Sep", "personDays": 420000}, {"month": "Oct", "personDays": 390000}, {"month": "Nov", "personDays": 360000}, {"month": "Dec", "personDays": 340000}, {"month": "Jan", "personDays": 370000}, {"month": "Feb", "personDays": 350000}, {"month": "Mar", "personDays": 330000}], "workCategories": {"roads": 450, "water": 320, "agriculture": 280, "buildings": 195}}'::jsonb),

('Varanasi', '[translate:वाराणसी]', 98000, 64000, 52, 7240000000, 18000, 12000, 38000, 1056, 72, 15, 6080000000, 970000000, 190000000,
'{"monthlyData": [{"month": "Apr", "personDays": 280000}, {"month": "May", "personDays": 340000}, {"month": "Jun", "personDays": 420000}, {"month": "Jul", "personDays": 490000}, {"month": "Aug", "personDays": 460000}, {"month": "Sep", "personDays": 400000}, {"month": "Oct", "personDays": 370000}, {"month": "Nov", "personDays": 340000}, {"month": "Dec", "personDays": 320000}, {"month": "Jan", "personDays": 350000}, {"month": "Feb", "personDays": 330000}, {"month": "Mar", "personDays": 310000}], "workCategories": {"roads": 380, "water": 290, "agriculture": 240, "buildings": 146}}'::jsonb),

('Agra', '[translate:आगरा]', 110000, 71000, 48, 7800000000, 19000, 13000, 42000, 1150, 80, 19, 6552000000, 1092000000, 156000000,
'{"monthlyData": [{"month": "Apr", "personDays": 300000}, {"month": "May", "personDays": 360000}, {"month": "Jun", "personDays": 435000}, {"month": "Jul", "personDays": 505000}, {"month": "Aug", "personDays": 470000}, {"month": "Sep", "personDays": 410000}, {"month": "Oct", "personDays": 380000}, {"month": "Nov", "personDays": 350000}, {"month": "Dec", "personDays": 330000}, {"month": "Jan", "personDays": 360000}, {"month": "Feb", "personDays": 340000}, {"month": "Mar", "personDays": 320000}], "workCategories": {"roads": 415, "water": 305, "agriculture": 260, "buildings": 170}}'::jsonb),

('Kanpur Nagar', '[translate:कानपुर नगर]', 95000, 62000, 41, 6890000000, 16000, 11000, 37000, 980, 68, 28, 5786000000, 924000000, 180000000,
'{"monthlyData": [{"month": "Apr", "personDays": 270000}, {"month": "May", "personDays": 320000}, {"month": "Jun", "personDays": 390000}, {"month": "Jul", "personDays": 460000}, {"month": "Aug", "personDays": 430000}, {"month": "Sep", "personDays": 370000}, {"month": "Oct", "personDays": 340000}, {"month": "Nov", "personDays": 320000}, {"month": "Dec", "personDays": 300000}, {"month": "Jan", "personDays": 330000}, {"month": "Feb", "personDays": 310000}, {"month": "Mar", "personDays": 290000}], "workCategories": {"roads": 350, "water": 270, "agriculture": 230, "buildings": 130}}'::jsonb),

('Prayagraj', '[translate:प्रयागराज]', 105000, 68000, 46, 7450000000, 18000, 12500, 40000, 1120, 75, 21, 6258000000, 1004000000, 188000000,
'{"monthlyData": [{"month": "Apr", "personDays": 290000}, {"month": "May", "personDays": 350000}, {"month": "Jun", "personDays": 425000}, {"month": "Jul", "personDays": 495000}, {"month": "Aug", "personDays": 460000}, {"month": "Sep", "personDays": 400000}, {"month": "Oct", "personDays": 370000}, {"month": "Nov", "personDays": 340000}, {"month": "Dec", "personDays": 320000}, {"month": "Jan", "personDays": 350000}, {"month": "Feb", "personDays": 330000}, {"month": "Mar", "personDays": 310000}], "workCategories": {"roads": 400, "water": 295, "agriculture": 255, "buildings": 170}}'::jsonb),

('Ghaziabad', '[translate:गाज़ियाबाद]', 88000, 57000, 39, 6200000000, 15000, 10000, 34000, 890, 62, 32, 5208000000, 836000000, 156000000,
'{"monthlyData": [{"month": "Apr", "personDays": 250000}, {"month": "May", "personDays": 300000}, {"month": "Jun", "personDays": 370000}, {"month": "Jul", "personDays": 440000}, {"month": "Aug", "personDays": 410000}, {"month": "Sep", "personDays": 350000}, {"month": "Oct", "personDays": 320000}, {"month": "Nov", "personDays": 300000}, {"month": "Dec", "personDays": 280000}, {"month": "Jan", "personDays": 310000}, {"month": "Feb", "personDays": 290000}, {"month": "Mar", "personDays": 270000}], "workCategories": {"roads": 320, "water": 250, "agriculture": 210, "buildings": 110}}'::jsonb),

('Meerut', '[translate:मेरठ]', 92000, 60000, 42, 6700000000, 16500, 10500, 36000, 940, 66, 26, 5628000000, 902000000, 170000000,
'{"monthlyData": [{"month": "Apr", "personDays": 265000}, {"month": "May", "personDays": 315000}, {"month": "Jun", "personDays": 385000}, {"month": "Jul", "personDays": 455000}, {"month": "Aug", "personDays": 425000}, {"month": "Sep", "personDays": 365000}, {"month": "Oct", "personDays": 335000}, {"month": "Nov", "personDays": 315000}, {"month": "Dec", "personDays": 295000}, {"month": "Jan", "personDays": 325000}, {"month": "Feb", "personDays": 305000}, {"month": "Mar", "personDays": 285000}], "workCategories": {"roads": 340, "water": 260, "agriculture": 225, "buildings": 115}}'::jsonb),

('Bareilly', '[translate:बरेली]', 102000, 66000, 44, 7100000000, 17500, 11500, 39000, 1080, 72, 22, 5963000000, 958000000, 179000000,
'{"monthlyData": [{"month": "Apr", "personDays": 285000}, {"month": "May", "personDays": 345000}, {"month": "Jun", "personDays": 415000}, {"month": "Jul", "personDays": 485000}, {"month": "Aug", "personDays": 455000}, {"month": "Sep", "personDays": 395000}, {"month": "Oct", "personDays": 365000}, {"month": "Nov", "personDays": 335000}, {"month": "Dec", "personDays": 315000}, {"month": "Jan", "personDays": 345000}, {"month": "Feb", "personDays": 325000}, {"month": "Mar", "personDays": 305000}], "workCategories": {"roads": 390, "water": 285, "agriculture": 250, "buildings": 155}}'::jsonb),

('Aligarh', '[translate:अलीगढ़]', 96000, 63000, 43, 6850000000, 16800, 11000, 37500, 1010, 70, 25, 5753000000, 923000000, 174000000,
'{"monthlyData": [{"month": "Apr", "personDays": 275000}, {"month": "May", "personDays": 325000}, {"month": "Jun", "personDays": 395000}, {"month": "Jul", "personDays": 465000}, {"month": "Aug", "personDays": 435000}, {"month": "Sep", "personDays": 375000}, {"month": "Oct", "personDays": 345000}, {"month": "Nov", "personDays": 325000}, {"month": "Dec", "personDays": 305000}, {"month": "Jan", "personDays": 335000}, {"month": "Feb", "personDays": 315000}, {"month": "Mar", "personDays": 295000}], "workCategories": {"roads": 365, "water": 268, "agriculture": 235, "buildings": 142}}'::jsonb),

('Gorakhpur', '[translate:गोरखपुर]', 118000, 76000, 50, 8200000000, 20000, 14000, 45000, 1210, 84, 17, 6888000000, 1107000000, 205000000,
'{"monthlyData": [{"month": "Apr", "personDays": 310000}, {"month": "May", "personDays": 370000}, {"month": "Jun", "personDays": 445000}, {"month": "Jul", "personDays": 515000}, {"month": "Aug", "personDays": 485000}, {"month": "Sep", "personDays": 425000}, {"month": "Oct", "personDays": 395000}, {"month": "Nov", "personDays": 365000}, {"month": "Dec", "personDays": 345000}, {"month": "Jan", "personDays": 375000}, {"month": "Feb", "personDays": 355000}, {"month": "Mar", "personDays": 335000}], "workCategories": {"roads": 440, "water": 315, "agriculture": 275, "buildings": 180}}'::jsonb)
ON CONFLICT (name) DO NOTHING;

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_districts_name ON districts(name);
CREATE INDEX IF NOT EXISTS idx_districts_name_hindi ON districts(name_hindi);
