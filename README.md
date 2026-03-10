# E-Commerce Platform

A production-quality, full-stack E-commerce platform built with Spring Boot (Java) and Next.js (TypeScript). Developed with industry best practices, clean architecture, and scalable design.

## Tech Stack

### **Backend**
*   **Java 17** / **Spring Boot 3**
*   **PostgreSQL** (Relational Data)
*   **Redis** (Catching, Session state)
*   **Spring Security** + **JWT** (Authentication)
*   **Maven** (Dependency Management)

### **Frontend**
*   **Next.js 14** (App Router)
*   **React 18** / **TypeScript**
*   **Tailwind CSS** (Styling)

### **DevOps & Infrastructure**
*   **Docker** & **Docker Compose**

---

## Architecture

The backend follows a standard multi-tier architectural pattern (Controller, Service, Repository) featuring:

*   **Modular Monolith Structure** - Domains are partitioned into standard e-commerce verticals (User, Product, Order, Cart).
*   **Global Exception Handling** - Structured error responses with unified formatting.
*   **DTO Layer** - Protection against overposting and maintaining separation of internal entities from public API representations.
*   **Redis Caching** - Integrated directly for high-availability reads.

The frontend uses Next.js server components efficiently where static rendering applies while maintaining rich interactive bounds with client components on the Cart and Product detail layers.

---

## Running the Application Locally (Docker)

The fastest and easiest way to spin up the entire platform is via Docker Compose.

### **Prerequisites**
*   Install [Docker Engine](https://docs.docker.com/engine/install/) and [Docker Compose](https://docs.docker.com/compose/install/).

### **Setup Instructions**
1. Clone this repository to your local machine:
   ```bash
   git clone <your-repository-url>
   cd ecommerce-platform
   ```

2. Start the services using Docker Compose from the root directory:
   ```bash
   docker-compose up --build -d
   ```

   *Docker will build the Java Backend and the Next.js Frontend. It will also pull and spin up PostgreSQL and Redis containers. Initial data (products, categories, and test user) will be automatically seeded.*

3. **To view logs:**
   ```bash
   docker-compose logs -f
   ```

4. **Access the Application:**
   *   **Frontend UI:** `http://localhost:3000`
   *   **Backend API:** `http://localhost:8080/api`

5. **Stop the Application:**
   ```bash
   docker-compose down
   ```

---

## Testing Accounts

The database comes pre-seeded with some data. You can log in using these default credentials:

| Role | Username | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@ecommerce.com` | `admin123` |
| **User** | `user@ecommerce.com` | `user123` |

---

## Project Structure

```text
ecommerce-platform/
│
├── backend/                   # Spring Boot REST API
│   ├── src/main/java          # Java Source Code
│   ├── src/main/resources     # Application YAML and static properties
│   ├── pom.xml                # Maven Dependencies
│   └── Dockerfile             # Backend Container Definition
│
├── frontend/                  # Next.js Application
│   ├── src/
│   │   ├── app                # Next.js App Router Pages
│   │   ├── components         # Reusable React UI Components
│   │   ├── services           # API integration calls
│   │   ├── types              # TypeScript interface definitions
│   │   └── utils              # Auth boundaries and utility funcs
│   ├── package.json           # Node Dependencies
│   └── Dockerfile             # Frontend Container Definition
│
├── docker-compose.yml         # Multi-container orchestration
└── README.md                  # Project Documentation
```

---

## Security Information

This repository DOES NOT contain sensitive configuration files `.env` or hardcoded credentials out-of-the-box (outside of local dev-docker environments). All production secrets should be injected via environment variables at deployment time. 

---

## Local Development (Without Docker)

If you prefer to run services manually for debugging:

### **Backend**
```bash
cd backend
mvn spring-boot:run
```
*(Requires a running PostgreSQL Database on `localhost:5432` with username `postgres` and a local Redis server on `localhost:6379`)*

### **Frontend**
```bash
cd frontend
npm install
npm run dev
```

---

## License & Usage

This application was constructed primarily as an enterprise-grade portfolio project highlighting end-to-end full-stack development best practices. Feel free to use it for inspiration or scaffolding!
