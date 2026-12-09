# Health Coach Application

A full-stack web application built to manage Health Coach applications. The platform allows applicants to register, log in and submit their professional details, while administrators can access and manage submitted applications.

Built using **Java, Spring Boot, React.js and MySQL**, with JWT-based authentication and role-based access control.

## 🚀 Tech Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios / Fetch API
- React Router

### Backend
- Java 17
- Spring Boot 3
- Spring Data JPA
- Spring Security
- REST APIs
- JWT Authentication
- Maven

### Database
- MySQL
- Hibernate ORM

## ✨ Features

### Authentication and Authorization
- User registration and login.
- JWT-based authentication.
- Password encryption using BCrypt.
- Access and refresh token generation.
- Logout with token revocation.
- Role-based access for applicants, reviewers and administrators.

### Health Coach Application Management
- Submit health coach applications.
- Store professional details, including:
  - Name
  - Specialization
  - Certification
  - Years of experience
  - Phone number
- Retrieve submitted applications.
- Update existing application details.
- Delete applications.
- Search applications by specialization.
- Retrieve an application associated with a username.

### Frontend
- React-based user interface.
- Registration and login pages.
- Application submission form.
- Application viewing and tracking screens.
- Protected frontend routes based on login status and role.

## 🏗️ Project Structure

```text
Health-Coach/
│
├── reactapp/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ApplyForm.js
│   │   │   ├── DisplayHealthCoach.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── TrackApplication.js
│   │   │   ├── MyApplication.js
│   │   │   ├── NavBar.js
│   │   │   └── Footer.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── springapp/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/examly/springapp/
│   │   │   │   ├── config/
│   │   │   │   ├── controller/
│   │   │   │   ├── dto/
│   │   │   │   ├── exception/
│   │   │   │   ├── model/
│   │   │   │   ├── repository/
│   │   │   │   ├── security/
│   │   │   │   └── service/
│   │   │   └── resources/
│   │   └── test/
│   └── pom.xml
│
└── .gitignore
```

## ⚙️ Getting Started

### Prerequisites

Make sure you have installed:

- Java JDK 17
- Node.js and npm
- MySQL Server
- Maven

### 1. Clone the Repository

```bash
git clone https://github.com/Tharu21s/Health-Coach.git
cd Health-Coach
```

### 2. Configure MySQL

Create a MySQL database:

```sql
CREATE DATABASE health_coach_db;
```

Configure your database connection in:

`springapp/src/main/resources/application.properties`

Example configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/health_coach_db
spring.datasource.username=YOUR_DB_USERNAME
spring.datasource.password=YOUR_DB_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

server.port=8080

jwt.secret=YOUR_LONG_RANDOM_SECRET
```

Use your own database credentials and a secure JWT secret. Never commit actual credentials or secrets to GitHub.

### 3. Run the Spring Boot Backend

Open a terminal:

```bash
cd springapp
mvn spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 4. Run the React Frontend

Open another terminal:

```bash
cd reactapp
npm install
npm start
```

Frontend runs at:

`http://localhost:8081`

## 🔗 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a user |
| POST | `/auth/login` | Authenticate a user |
| POST | `/auth/logout` | Logout and revoke tokens |
| POST | `/auth/refresh` | Generate a new access token |

### Health Coach Applications

| Method | Endpoint | Description |
|---|---|---|
| POST | `/apply` | Submit an application |
| POST | `/addCoach` | Add a health coach |
| GET | `/getAllCoaches` | Retrieve all applications |
| GET | `/myApplication` | Retrieve an application by authenticated user |
| PUT | `/updateCoach/{id}` | Update an application |
| DELETE | `/deleteCoach/{id}` | Delete an application |
| GET | `/searchBySpecialization` | Search by specialization |

Most application endpoints require authentication.

## 🧪 Testing

The backend includes Spring Boot test classes and authentication controller tests.

Run backend tests using:

```bash
cd springapp
mvn test
```

Run frontend tests using:

```bash
cd reactapp
npm test
```

## 🔐 Security

The application uses:

- Spring Security for endpoint protection.
- JWT for token-based authentication.
- BCrypt for password hashing.
- Role-based authorization.
- Token revocation during logout.

**Note:** This project is intended as an academic and portfolio project. Review authorization, token handling, configuration and deployment security before using it in production.

## 👨‍💻 Developer

**Tharun S**

B.Tech Information Technology

GitHub: [@Tharu21s](https://github.com/Tharu21s)

---

⭐ If you find this project useful, consider giving the repository a star.
