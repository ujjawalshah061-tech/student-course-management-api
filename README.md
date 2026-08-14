# Student Course Management API

A RESTful backend API for managing students, courses, and course enrollments.

## Tech Stack

* Node.js
* Express.js
* TypeScript
* TypeORM
* MySQL

## Features

### Student Management

* Create student
* Get all students
* Get student by ID
* Update student
* Delete student

### Course Management

* Create course
* Get all courses
* Get course by ID
* Update course
* Delete course

### Enrollment Management

* Create enrollment
* Get all enrollments
* Get enrollment by ID
* Update enrollment
* Delete enrollment
* Validate student and course before enrollment

## Project Structure

```text
src/
├── config/
├── controllers/
│   ├── course.controller.ts
│   └── enrollment.controller.ts
├── models/
│   ├── Student.ts
│   ├── Course.ts
│   └── Enrollment.ts
├── routes/
│   ├── course.routes.ts
│   └── enrollment.route.ts
├── services/
│   ├── course.service.ts
│   └── enrollment.service.ts
└── app.ts
```

## Database

This project uses MySQL with TypeORM.

Database name:

```text
student_management
```

Create the database in MySQL before running the application.

## Installation

Clone the repository:

```bash
git clone https://github.com/ujjawalshah061-tech/student-course-management-api.git
```

Go to the project directory:

```bash
cd student-course-management-api
```

Install dependencies:

```bash
npm install
```

Configure your database credentials in the `.env` file.

## Run the Project

Start the development server:

```bash
npm run dev
```

The server runs on:

```text
http://localhost:5000
```

## API Endpoints

### Students

| Method | Endpoint        | Description       |
| ------ | --------------- | ----------------- |
| POST   | `/students`     | Create student    |
| GET    | `/students`     | Get all students  |
| GET    | `/students/:id` | Get student by ID |
| PUT    | `/students/:id` | Update student    |
| DELETE | `/students/:id` | Delete student    |

### Courses

| Method | Endpoint       | Description      |
| ------ | -------------- | ---------------- |
| POST   | `/courses`     | Create course    |
| GET    | `/courses`     | Get all courses  |
| GET    | `/courses/:id` | Get course by ID |
| PUT    | `/courses/:id` | Update course    |
| DELETE | `/courses/:id` | Delete course    |

### Enrollments

| Method | Endpoint           | Description          |
| ------ | ------------------ | -------------------- |
| POST   | `/enrollments`     | Create enrollment    |
| GET    | `/enrollments`     | Get all enrollments  |
| GET    | `/enrollments/:id` | Get enrollment by ID |
| PUT    | `/enrollments/:id` | Update enrollment    |
| DELETE | `/enrollments/:id` | Delete enrollment    |

## Enrollment Validation

Before creating an enrollment, the API checks whether:

* The student exists.
* The course exists.

If the student or course does not exist, the enrollment is rejected.

## Testing

The APIs can be tested using Postman.

## Author

**Ujjawal Kumar Sah**

GitHub: https://github.com/ujjawalshah061-tech
