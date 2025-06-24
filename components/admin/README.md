# School Admissions Website - Admin Panel

This document provides an overview of the admin panel created for the school admissions website. It details the features, implementation, and setup instructions.

## 1. Project Overview

This project is a modern, responsive school admissions website built with Nuxt.js, Vue.js, and Tailwind CSS. The backend is powered by Supabase, which handles the database, authentication, and file storage.

## 2. Admin Panel

The admin panel is a secure, dedicated section of the website for authorized administrators to manage student admission applications.

### 2.1. Features Implemented

- **Secure Authentication**: Access is restricted to authorized personnel only. Authentication is handled via Google Sign-In, integrated with Supabase Auth.
- **Role-Based Access Control**: Only users with specific email addresses (defined in `AdminLayout.vue`) can access the admin routes. Unauthorized users are presented with a restricted access page.
- **Admin Dashboard**: A central landing page for the admin section.
- **Application Management**:
    - **Comprehensive Application Table (`AdminApplicationTable.vue`)**: Displays all submitted student applications in a clear, sortable, and searchable table.
    - **Filtering and Searching**: Admins can filter applications by status or search for specific applications by name or email.
    - **Pagination**: Efficiently handles a large number of applications with paginated data loading.
- **Application Detail View (`AdminApplicationDetail.vue`)**:
    - Clicking on an application opens a modal with detailed information about the student, parents, and submitted data.
- **Secure Document Handling**:
    - **Document Preview**: Admins can preview uploaded documents (like photos and transcripts) directly within the application detail view.
    - **Secure Download**: Documents are stored securely in Supabase Storage and can be downloaded. Access is protected by Supabase's policies.

### 2.2. Technologies Used

- **Frontend**:
    - **Nuxt.js (v3)**: A powerful Vue.js framework for building server-side rendered and static websites.
    - **Vue.js (v3)**: The core JavaScript framework.
    - **Tailwind CSS**: A utility-first CSS framework for rapid UI development.
- **Backend & Database**:
    - **Supabase**: An open-source Firebase alternative.
        - **Supabase Auth**: For user authentication (Google OAuth).
        - **Supabase Database**: A PostgreSQL database for storing application data.
        - **Supabase Storage**: For securely storing user-uploaded documents.
- **State Management**:
    - **Pinia (via Nuxt Composables)**: For managing shared state across components (e.g., user session, application data).

## 3. Implementation Details

### 3.1. Authentication Flow

1.  The admin section is protected by `components/admin/AdminLayout.vue`.
2.  This layout component checks for an active user session via the `useAuth` composable.
3.  It verifies if the authenticated user's email is present in the `ADMIN_EMAILS` list.
4.  If the user is not authenticated or not an authorized admin, they are shown a login prompt or an access denied message.
5.  Login is handled via a Google OAuth flow managed by Supabase.

### 3.2. Security

- **Frontend Protection**: All admin pages use the `AdminLayout.vue`, which acts as a route guard.
- **Backend Security**: Supabase **Row Level Security (RLS)** policies are crucial. These policies must be configured in the Supabase dashboard to ensure that:
    - Only authenticated users can query the database.
    - Only users with an admin role (or matching an admin email) can view all application data.
    - Users can only view/edit their own data (for non-admin roles).
    - File access in Supabase Storage is restricted based on user roles and ownership.

### 3.3. Code Structure

- `pages/admin/`: Contains the entry pages for the admin panel.
    - `index.vue`: The main dashboard page.
    - `applications.vue`: The page for viewing and managing applications.
- `components/admin/`: Contains all Vue components specific to the admin panel.
    - `AdminLayout.vue`: The main layout and auth guard.
    - `AdminApplicationTable.vue`: The core component for displaying the applications list.
    - `AdminApplicationDetail.vue`: The modal for viewing application details.
- `composables/`: Contains reusable logic.
    - `useAuth.js`: Manages authentication state and logic with Supabase.
- `server/api/`: Contains server-side API routes for handling data submission and processing (e.g., fetching applications).

## 4. Setup and Usage

### 4.1. Prerequisites

- Node.js (LTS version)
- npm or yarn

### 4.2. Installation

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```

### 4.3. Environment Variables

Create a `.env` file in the root of the project and add your Supabase project credentials:

```env
SUPABASE_URL="YOUR_SUPABASE_URL"
SUPABASE_KEY="YOUR_SUPABASE_ANON_KEY"
```

### 4.4. Running the Project

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

### 4.5. Accessing the Admin Panel

1.  Navigate to `http://localhost:3000/admin`.
2.  You will be prompted to sign in. Use a Google account whose email is listed in the `ADMIN_EMAILS` array in `components/admin/AdminLayout.vue`.

## 5. Future Enhancements (TODO)

- **Application Status Updates**: Implement functionality for admins to approve, reject, or waitlist applications.
- **Dashboard Analytics**: Add charts and metrics to the admin dashboard to visualize application trends.
- **Bulk Actions**: Allow admins to perform actions (like changing status) on multiple applications at once.
- **Email Notifications**: Integrate an email service to send automated notifications to applicants when their application status changes.
- **Comprehensive Testing**: Add end-to-end tests for the admin panel user flows using a framework like Cypress.
