# GOOD TEAM CRM - System Architecture

## Overview
A comprehensive call center CRM management system built with modern web technologies, featuring role-based access control, real-time notifications, and sophisticated data management.

## Technology Stack
- **Frontend**: React + TypeScript + Next.js
- **UI Framework**: TailwindCSS + shadcn/ui components
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth with role-based access
- **Real-time**: Supabase Realtime subscriptions
- **State Management**: React Context + Zustand
- **Animations**: Framer Motion + Anime.js

## System Architecture

### Core Modules
1. **Authentication & Authorization**
   - Multi-role system (Admin, TTC Operator, Call Center Operator)
   - Secure session management
   - Role-based UI rendering

2. **User Management**
   - CRUD operations for operators
   - Profile management with hire dates and salary rates
   - Status tracking (active/inactive)

3. **Lead Management System**
   - Lead creation and editing by TTC operators
   - Lead assignment and tracking
   - Status workflow management

4. **Call Attempts Tracking**
   - Multiple call attempts per lead
   - Result recording and notes
   - Progress tracking

5. **Attendance System**
   - Clock in/out functionality
   - Automatic time tracking
   - Calendar view with attendance history

6. **Scripts Management**
   - Admin-controlled script creation
   - Categorized script organization
   - Search and filter capabilities

7. **Real-time Chat System**
   - Instant messaging between operators
   - Online/offline status indicators
   - Notification system for new leads

8. **Salary Management**
   - Monthly salary tracking
   - Bonus and deduction management
   - Payment status tracking

## Database Schema

### Users Table
```sql
- id (uuid, primary key)
- email (varchar)
- name (varchar)
- role (enum: 'admin', 'ttc_operator', 'call_center_operator')
- hire_date (date)
- salary_rate (decimal)
- status (enum: 'active', 'inactive')
- created_at (timestamp)
- updated_at (timestamp)
```

### Leads Table
```sql
- id (uuid, primary key)
- timestamp (timestamp)
- manager (varchar)
- lead_name (varchar)
- phone_number (varchar)
- chat_id (varchar)
- geo (varchar)
- stage (varchar)
- individual_request (text)
- call_source (varchar)
- created_by (uuid, foreign key to users)
- assigned_to (uuid, foreign key to users, nullable)
- status (enum: 'new', 'in_progress', 'completed', 'closed')
- created_at (timestamp)
- updated_at (timestamp)
```

### Call Attempts Table
```sql
- id (uuid, primary key)
- lead_id (uuid, foreign key to leads)
- operator_id (uuid, foreign key to users)
- attempt_number (integer)
- call_result (enum: 'no_answer', 'busy', 'interested', 'not_interested', 'call_back', 'wrong_number')
- notes (text)
- timestamp (timestamp)
- duration (integer, seconds)
```

### Attendance Table
```sql
- id (uuid, primary key)
- operator_id (uuid, foreign key to users)
- check_in_time (timestamp)
- check_out_time (timestamp, nullable)
- date (date)
- status (enum: 'present', 'absent', 'late', 'early_departure')
- total_hours (decimal, nullable)
```

### Scripts Table
```sql
- id (uuid, primary key)
- script_name (varchar)
- script_content (text)
- category (varchar)
- created_by (uuid, foreign key to users)
- is_active (boolean)
- created_at (timestamp)
- updated_at (timestamp)
```

### Messages Table
```sql
- id (uuid, primary key)
- sender_id (uuid, foreign key to users)
- receiver_id (uuid, foreign key to users, nullable)
- message_content (text)
- message_type (enum: 'direct', 'group', 'system')
- timestamp (timestamp)
- is_read (boolean)
- lead_id (uuid, foreign key to leads, nullable)
```

### Salaries Table
```sql
- id (uuid, primary key)
- operator_id (uuid, foreign key to users)
- month (integer)
- year (integer)
- base_salary (decimal)
- bonuses (decimal, default 0)
- deductions (decimal, default 0)
- total_salary (decimal)
- status (enum: 'pending', 'paid')
- paid_date (date, nullable)
- created_at (timestamp)
```

## Security Features
- Row-level security in Supabase
- Environment variable configuration
- Secure API endpoints
- Input validation and sanitization
- Rate limiting for API calls

## Real-time Features
- Instant notifications for new leads
- Live chat messaging
- Real-time attendance updates
- Live dashboard statistics

## Performance Optimizations
- Database indexing on frequently queried fields
- Optimized React components with memoization
- Efficient state management
- Lazy loading for large datasets
- Image optimization and compression