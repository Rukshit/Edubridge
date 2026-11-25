# EduBridge — Multilingual Academic Communication & Support Platform
**B.Tech ICT Final-Year Project — Marwadi University, Rajkot, Gujarat**  
**Student:** B Rukshith Naidu | **Project Guide:** Ganpati Rathia

EduBridge is a modern, multilingual student–teacher–parent communication and academic-support platform designed for universities. It centralizes academic records, student-specific tri-party communication, language-aware messages, contextual university guidance, and meeting coordination into one secure system.

---

## 1. Technology Architecture & SRS Compliance

This update transforms the prototype into a real working SaaS platform adhering to the **EduBridge Software Requirements Specification (SRS)**:

| Requirement Area | SRS Clause | Implementation Status |
| :--- | :--- | :--- |
| **Email OTP Verification** | FR-01 to FR-05 | Implemented in `RegisterPage`, `LoginPage`, and `OtpModal` with 6-digit auto-advancing inputs, 30s countdown, resend capability, and verification feedback. |
| **Authentication & Recovery** | FR-06 to FR-09 | Password login, Passwordless Magic OTP login, and OTP-based password recovery (`/forgot-password`). |
| **Single-Active-Device Policy** | FR-10 to FR-13 | Server/session-backed `active_sessions` tracking. Concurrent logins on a second device trigger conflict detection with an option to revoke the previous session. |
| **Role & Profile Management** | FR-14 to FR-17 | Distinct roles: `student`, `teacher`, `parent`, `admin`. Privileged roles require authorized passcodes or remain in `pending` approval. BCP-47 language support includes Telugu (`te`), Gujarati (`gu`), Hindi (`hi`), English (`en`), etc. |
| **Role-Protected Dashboards** | FR-18 to FR-22 | Protected route guards (`ProtectedRoute.jsx`) block unauthorized role escalation (e.g. students cannot access `/app/teacher` or `/app/admin`). |
| **Parent-Student Linking** | FR-21, FR-25, 11.2 | Parents submit link requests with student roll numbers; only approved `parent_student_links` permit viewing student academic records. |
| **Tri-Party Communication Room**| FR-27 to FR-33 | Student-specific private room connecting Student, Teacher, and Parent with Academic Context and Contextual Guide Wiki. |
| **Database & Row Level Security**| Section 11 | Complete PostgreSQL migration script (`supabase_schema.sql`) for Supabase PostgreSQL with 18+ tables, RLS policies, and Auth trigger. |

---

## 2. Supabase Project Configuration

Your live Supabase project is configured in `.env`:

```env
VITE_SUPABASE_URL=https://seamltyqhvuqiywlqthq.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_qSR1fgCnb5TpSeo_OYstcw_WVpwxUUX
```

### Applying the Database Migration:
1. Open your Supabase Project Dashboard: [https://supabase.com/dashboard/project/seamltyqhvuqiywlqthq](https://supabase.com/dashboard/project/seamltyqhvuqiywlqthq)
2. In the left navigation, click on **SQL Editor** -> **New Query**.
3. Copy and paste the entire contents of `supabase_schema.sql` into the SQL Editor.
4. Click **Run** to generate all tables (`departments`, `users`, `profiles`, `parent_student_links`, `active_sessions`, `courses`, `course_enrollments`, `attendance_records`, `marks`, `assignments`, `submissions`, `notices`, `communication_rooms`, `room_members`, `messages`, `guides`, `meetings`, `audit_logs`) and enable Row Level Security (RLS) policies.

---

## 3. Instant Pre-Configured Test Accounts

For evaluation and project guide demonstration, 4 verified role accounts are available with 1-click autofill on the `/login` screen:

| Role | Email | Default Password | Profile Details |
| :--- | :--- | :--- | :--- |
| **Student** | `alex.chen@university.demo` | `password123` | Alex Chen · Roll #2023-CS-042 · B.Tech CSE Year 3 |
| **Teacher / Mentor** | `sarah.jenkins@university.demo` | `password123` | Dr. Sarah Jenkins · Associate Professor CSE · Employee #FAC-CSE-018 |
| **Parent** | `david.chen@parent.demo` | `password123` | David Chen · Linked Parent to Alex Chen |
| **Admin / HOD** | `robert.vance@university.demo` | `admin123` | Prof. Robert Vance · Head of Department CSE |

> [!TIP]
> You can also click **Create Account** (`/register`) to sign up a brand-new user with any role, experience the 6-digit Email OTP verification flow, and access their authorized dashboard.

---

## 4. Key Routes & Security Architecture

### Public & Authentication Routes:
- `/` — Public SaaS Landing Page with platform overview, feature cards, and role workflows
- `/login` — Real Login page supporting Password and Email OTP authentication with Single Active Device policy
- `/register` — Full registration flow with role selection, student roll number / employee ID, and Email OTP verification
- `/forgot-password` — OTP-based password recovery flow

### Protected Role Portals (`/app/*`):
- `/app/student` — **Student Dashboard** (authorized for `student` and `admin` roles only)
- `/app/teacher` — **Faculty Mentor Portal** (authorized for `teacher` and `admin` roles only)
- `/app/parent` — **Parent & Guardian Portal** (authorized for `parent` and `admin` roles only; views only approved linked students)
- `/app/admin` — **University Administration** (authorized for `admin` role only; manages user directory, approves pending teacher accounts, and approves parent-student links)

### Shared Modules:
- `/app/communication/:studentId` — **Tri-Party Student Communication Room**
- `/app/attendance` — **Attendance Records & Medical Condonation**
- `/app/academics` — **Curriculum, Internal Marks & Interactive GPA Simulator**
- `/app/assignments` — **Coursework Submissions & Feedback Rubrics**
- `/app/notices` — **University Bulletins & Official Circulars**
- `/app/meetings` — **Parent–Teacher–Student Conference Coordination**
- `/app/guide` — **Contextual Guide Center & University Policy Wiki**
- `/app/calendar` — **Academic Calendar & Schedule**
- `/app/settings` — **Account Preferences, Multilingual Settings & Privacy**

---

## 5. Development & Execution

```bash
# Start development server
npm run dev

# Build production bundle
npm run build

# Preview build locally
npm run preview
```

Development server runs at: `http://localhost:5173/`
