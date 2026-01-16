-- Gym Management System Database Schema
-- Supabase PostgreSQL Schema
-- Version: 1.0.0
-- Date: 2026-01-16

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable Row Level Security
ALTER DATABASE postgres SET "app.jwt_secret" TO 'your-jwt-secret';

-- =============================================
-- USERS TABLE (Extended from Supabase Auth)
-- =============================================
CREATE TABLE public.users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('admin', 'member', 'user')),
    full_name TEXT NOT NULL,
    phone TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- MEMBERS TABLE
-- =============================================
CREATE TABLE public.members (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT NOT NULL,
    address TEXT,
    date_of_birth DATE,
    gender TEXT CHECK (gender IN ('male', 'female', 'other')),
    emergency_contact TEXT,
    emergency_phone TEXT,
    blood_group TEXT,
    medical_conditions TEXT,
    join_date DATE NOT NULL DEFAULT CURRENT_DATE,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended')),
    profile_image TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- PACKAGES TABLE
-- =============================================
CREATE TABLE public.packages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    description TEXT,
    duration_months INTEGER NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    features TEXT[],
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- BILLS TABLE
-- =============================================
CREATE TABLE public.bills (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    member_id UUID NOT NULL REFERENCES public.members(id) ON DELETE CASCADE,
    package_id UUID REFERENCES public.packages(id),
    bill_number TEXT UNIQUE NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    discount DECIMAL(10, 2) DEFAULT 0,
    tax DECIMAL(10, 2) DEFAULT 0,
    total_amount DECIMAL(10, 2) NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'overdue', 'cancelled')),
    issue_date DATE NOT NULL DEFAULT CURRENT_DATE,
    due_date DATE NOT NULL,
    payment_date DATE,
    payment_method TEXT CHECK (payment_method IN ('cash', 'card', 'upi', 'net_banking', 'other')),
    notes TEXT,
    created_by UUID REFERENCES public.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- NOTIFICATIONS TABLE
-- =============================================
CREATE TABLE public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('fee_reminder', 'payment_received', 'gym_closed', 'announcement')),
    target_role TEXT CHECK (target_role IN ('all', 'admin', 'member', 'user')),
    target_member_id UUID REFERENCES public.members(id) ON DELETE CASCADE,
    is_read BOOLEAN DEFAULT FALSE,
    priority TEXT DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
    created_by UUID REFERENCES public.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    expires_at TIMESTAMP WITH TIME ZONE
);

-- =============================================
-- SUPPLEMENTS TABLE
-- =============================================
CREATE TABLE public.supplements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    description TEXT,
    brand TEXT,
    category TEXT,
    price DECIMAL(10, 2) NOT NULL,
    stock_quantity INTEGER DEFAULT 0,
    unit TEXT NOT NULL,
    image_url TEXT,
    ingredients TEXT[],
    benefits TEXT[],
    usage_instructions TEXT,
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- DIET PLANS TABLE
-- =============================================
CREATE TABLE public.diet_plans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    member_id UUID REFERENCES public.members(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    goal TEXT,
    duration_days INTEGER,
    calories_target INTEGER,
    protein_target INTEGER,
    carbs_target INTEGER,
    fat_target INTEGER,
    meals JSONB,
    notes TEXT,
    created_by UUID REFERENCES public.users(id),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- ACTIVITY LOGS TABLE
-- =============================================
CREATE TABLE public.activity_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    entity_type TEXT,
    entity_id UUID,
    details JSONB,
    ip_address TEXT,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- INDEXES
-- =============================================
CREATE INDEX idx_members_user_id ON public.members(user_id);
CREATE INDEX idx_members_email ON public.members(email);
CREATE INDEX idx_members_status ON public.members(status);
CREATE INDEX idx_bills_member_id ON public.bills(member_id);
CREATE INDEX idx_bills_status ON public.bills(status);
CREATE INDEX idx_bills_due_date ON public.bills(due_date);
CREATE INDEX idx_notifications_target_member ON public.notifications(target_member_id);
CREATE INDEX idx_notifications_type ON public.notifications(type);
CREATE INDEX idx_diet_plans_member_id ON public.diet_plans(member_id);
CREATE INDEX idx_activity_logs_user_id ON public.activity_logs(user_id);
CREATE INDEX idx_activity_logs_created_at ON public.activity_logs(created_at);

-- =============================================
-- FUNCTIONS
-- =============================================

-- Update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Generate bill number
CREATE OR REPLACE FUNCTION generate_bill_number()
RETURNS TRIGGER AS $$
BEGIN
    NEW.bill_number = 'BILL-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || LPAD(NEXTVAL('bill_number_seq')::TEXT, 6, '0');
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create bill number sequence
CREATE SEQUENCE IF NOT EXISTS bill_number_seq START 1;

-- =============================================
-- TRIGGERS
-- =============================================

-- Update timestamps
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_members_updated_at BEFORE UPDATE ON public.members
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_packages_updated_at BEFORE UPDATE ON public.packages
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_bills_updated_at BEFORE UPDATE ON public.bills
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_supplements_updated_at BEFORE UPDATE ON public.supplements
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_diet_plans_updated_at BEFORE UPDATE ON public.diet_plans
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Generate bill number on insert
CREATE TRIGGER generate_bill_number_trigger BEFORE INSERT ON public.bills
    FOR EACH ROW EXECUTE FUNCTION generate_bill_number();

-- =============================================
-- ROW LEVEL SECURITY (RLS)
-- =============================================

-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.supplements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.diet_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view own data" ON public.users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Admins can view all users" ON public.users
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Members policies
CREATE POLICY "Admins can manage all members" ON public.members
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

CREATE POLICY "Members can view own data" ON public.members
    FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can view all members" ON public.members
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND role IN ('user', 'member', 'admin')
        )
    );

-- Bills policies
CREATE POLICY "Admins can manage all bills" ON public.bills
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

CREATE POLICY "Members can view own bills" ON public.bills
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.members 
            WHERE id = member_id AND user_id = auth.uid()
        )
    );

-- Notifications policies
CREATE POLICY "Admins can manage all notifications" ON public.notifications
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

CREATE POLICY "Members can view own notifications" ON public.notifications
    FOR SELECT USING (
        target_member_id IN (
            SELECT id FROM public.members WHERE user_id = auth.uid()
        ) OR target_role = 'all' OR target_role IN (
            SELECT role FROM public.users WHERE id = auth.uid()
        )
    );

-- Packages policies (public read, admin write)
CREATE POLICY "Anyone can view active packages" ON public.packages
    FOR SELECT USING (is_active = TRUE);

CREATE POLICY "Admins can manage packages" ON public.packages
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Supplements policies
CREATE POLICY "Anyone can view available supplements" ON public.supplements
    FOR SELECT USING (is_available = TRUE);

CREATE POLICY "Admins can manage supplements" ON public.supplements
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Diet plans policies
CREATE POLICY "Admins can manage all diet plans" ON public.diet_plans
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

CREATE POLICY "Members can view own diet plans" ON public.diet_plans
    FOR SELECT USING (
        member_id IN (
            SELECT id FROM public.members WHERE user_id = auth.uid()
        )
    );

-- Activity logs policies
CREATE POLICY "Admins can view all activity logs" ON public.activity_logs
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

CREATE POLICY "Users can view own activity logs" ON public.activity_logs
    FOR SELECT USING (user_id = auth.uid());

-- =============================================
-- SAMPLE DATA
-- =============================================

-- Insert default packages
INSERT INTO public.packages (name, description, duration_months, price, features) VALUES
('Monthly Plan', 'Basic monthly membership', 1, 1000.00, ARRAY['Gym Access', 'Basic Equipment', 'Locker Facility']),
('Quarterly Plan', '3-month membership with discount', 3, 2700.00, ARRAY['Gym Access', 'All Equipment', 'Locker Facility', '10% Discount']),
('Half-Yearly Plan', '6-month membership with benefits', 6, 5000.00, ARRAY['Gym Access', 'All Equipment', 'Locker Facility', 'Personal Trainer (2 sessions)', '15% Discount']),
('Yearly Plan', 'Annual membership with premium benefits', 12, 9000.00, ARRAY['Gym Access', 'All Equipment', 'Premium Locker', 'Personal Trainer (5 sessions)', 'Diet Consultation', '25% Discount']);

-- Insert sample supplements
INSERT INTO public.supplements (name, description, brand, category, price, stock_quantity, unit, benefits) VALUES
('Whey Protein', 'Premium whey protein isolate', 'MuscleBlaze', 'Protein', 2499.00, 50, '1kg', ARRAY['Muscle Growth', 'Quick Recovery', 'High Quality']),
('Mass Gainer', 'High-calorie mass gainer supplement', 'Optimum Nutrition', 'Mass Gainer', 3299.00, 30, '2kg', ARRAY['Weight Gain', 'Muscle Mass', 'Energy Boost']),
('Pre-Workout', 'Energy boosting pre-workout supplement', 'Cellucor', 'Pre-Workout', 1999.00, 40, '300g', ARRAY['Energy', 'Focus', 'Endurance']),
('BCAA', 'Branched-chain amino acids', 'Scivation', 'Amino Acids', 1799.00, 45, '400g', ARRAY['Muscle Recovery', 'Reduce Fatigue', 'Muscle Protein Synthesis']);

-- =============================================
-- FUNCTIONS FOR APPLICATION
-- =============================================

-- Function to check overdue bills
CREATE OR REPLACE FUNCTION check_overdue_bills()
RETURNS void AS $$
BEGIN
    UPDATE public.bills
    SET status = 'overdue'
    WHERE status = 'pending'
    AND due_date < CURRENT_DATE;
END;
$$ LANGUAGE plpgsql;

-- Function to get member statistics
CREATE OR REPLACE FUNCTION get_member_stats()
RETURNS TABLE (
    total_members BIGINT,
    active_members BIGINT,
    inactive_members BIGINT,
    new_this_month BIGINT
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        COUNT(*)::BIGINT AS total_members,
        COUNT(*) FILTER (WHERE status = 'active')::BIGINT AS active_members,
        COUNT(*) FILTER (WHERE status = 'inactive')::BIGINT AS inactive_members,
        COUNT(*) FILTER (WHERE join_date >= DATE_TRUNC('month', CURRENT_DATE))::BIGINT AS new_this_month
    FROM public.members;
END;
$$ LANGUAGE plpgsql;

-- =============================================
-- GRANTS
-- =============================================

-- Grant permissions to authenticated users
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO authenticated;

-- =============================================
-- COMMENTS
-- =============================================

COMMENT ON TABLE public.users IS 'Extended user information with roles';
COMMENT ON TABLE public.members IS 'Gym members information';
COMMENT ON TABLE public.packages IS 'Membership packages and pricing';
COMMENT ON TABLE public.bills IS 'Payment bills and receipts';
COMMENT ON TABLE public.notifications IS 'System notifications and alerts';
COMMENT ON TABLE public.supplements IS 'Supplement store inventory';
COMMENT ON TABLE public.diet_plans IS 'Member diet and nutrition plans';
COMMENT ON TABLE public.activity_logs IS 'System activity and audit logs';
