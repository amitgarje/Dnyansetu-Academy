# Dnyansetu Academy

Dnyansetu Academy is a premium EdTech platform offering high-quality learning experiences for students, complete with interactive live classes, recorded lectures, comprehensive study notes, and mock tests.

## Features

*   **Premium Design**: Modern, responsive, and beautifully animated UI powered by React and TailwindCSS.
*   **Student Dashboard**: Track learning progress, watch lectures, download notes, take mock tests, and join live classes.
*   **Admin Panel**: Full control over Courses, Batches, Lectures, Notes, Tests, Students, Payments, and Advertisements.
*   **Live Class Integration**: Students can seamlessly join scheduled live classes with real-time status updates directly from their dashboard.
*   **Automated Advertisement System**: Easily display and manage active promotional banners across the site.
*   **Payment Verification**: Upload payment screenshots directly to the platform for admin approval to grant course access.

## Tech Stack

### Frontend
*   **Framework**: React (Vite)
*   **Styling**: TailwindCSS
*   **Icons**: Lucide React
*   **Routing**: React Router DOM

### Backend
*   **Framework**: Spring Boot 3.3.0 (Java)
*   **Database**: MySQL
*   **Security**: Spring Security + JWT Authentication
*   **API Documentation**: Swagger / OpenAPI

## Getting Started

### Prerequisites
*   Node.js & npm (for frontend)
*   Java Development Kit (JDK) 17+ (for backend)
*   MySQL Database

### Setup Instructions

#### Backend Setup
1. Navigate to the `backend` directory.
2. Update `src/main/resources/application.properties` with your MySQL database credentials.
3. Run the backend using Maven wrapper:
   ```bash
   ./mvnw spring-boot:run
   ```
   The API will be available at `http://localhost:8080`.

#### Frontend Setup
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

## Roles & Access
*   **Admin**: `admin@dnyansetu.com` (Requires `ROLE_ADMIN` permissions)
*   **Student**: Students can register via the web application or app.

## License
All rights reserved © Dnyansetu Academy
