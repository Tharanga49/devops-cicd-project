# DevOps CI/CD Learning Project - Node.js Edition

## Overview
Building production-grade DevOps projects to master CI/CD, containerization, and cloud infrastructure using Node.js and Express.

## Current Project: Express.js REST API

A professional REST API demonstrating microservice architecture and DevOps best practices.

### Features
- ✅ RESTful API with multiple endpoints
- ✅ Health check with uptime and memory metrics
- ✅ Environment-based configuration (12-factor app)
- ✅ Comprehensive API documentation endpoint
- ✅ Professional error handling (404s)
- ✅ Docker-ready (0.0.0.0 binding)
- ✅ Production-grade code organization

### API Endpoints

#### Main Endpoint
```
GET /
```
Returns application information, version, environment, and available endpoints.

#### Health Check
```
GET /health
```
Used by Kubernetes liveness/readiness probes and monitoring systems.
Returns service health, uptime, and memory usage.

#### Application Info
```
GET /api/info
```
Returns application metadata, technologies used, and links.

#### API Documentation
```
GET /api/docs
```
Self-documenting API - lists all available endpoints with descriptions.

### Running Locally

#### Prerequisites
- Node.js 14+ (LTS recommended)
- npm 6+

#### Installation & Setup
```bash
# Clone the repository
git clone https://github.com/Tharanga49/devops-cicd-project.git
cd devops-cicd-project

# Install dependencies
npm install

# Run the application
npm start
```

#### For Development (with auto-restart)
```bash
npm run dev
```

#### Testing Endpoints
```bash
# Test main endpoint
curl http://localhost:5000

# Test health check
curl http://localhost:5000/health

# Test API info
curl http://localhost:5000/api/info

# Test API docs
curl http://localhost:5000/api/docs
```

### Environment Variables

Configure the application using environment variables:
```bash
# Set port (default: 5000)
export PORT=3000

# Set application version (default: v1.0.0)
export APP_VERSION=v2.0.0

# Set environment (default: development)
export ENVIRONMENT=production

# Run with custom config
npm start
```

### Technology Stack
- **Runtime:** Node.js 20.x LTS
- **Framework:** Express.js 4.x
- **Coming Soon:** Docker, Jenkins, Kubernetes, Terraform, AWS

### Project Structure
```
devops-cicd-project/
├── server.js              # Main application file
├── package.json           # Project configuration & dependencies
├── package-lock.json      # Dependency lock file
├── .gitignore            # Git ignore rules
├── README.md             # Project documentation
└── node_modules/         # Dependencies (not committed)
```

### Learning Roadmap
- [x] **Day 1:** Node.js REST API with Express ✅
- [ ] **Week 1:** Dockerize the application
- [ ] **Week 2:** Jenkins CI/CD pipeline
- [ ] **Week 3:** Deploy to Kubernetes
- [ ] **Week 4:** Infrastructure as Code with Terraform
- [ ] **Week 5:** Monitoring with Prometheus & Grafana
- [ ] **Week 6:** GitOps with ArgoCD

### Why This Project?

This project demonstrates real-world DevOps practices:

1. **Microservice Architecture** - Single-responsibility service
2. **Health Checks** - Kubernetes/monitoring integration
3. **12-Factor App** - Environment-based configuration
4. **API-First Design** - RESTful endpoints with JSON
5. **Self-Documenting** - Built-in API documentation
6. **Production-Ready** - Error handling, logging, metrics
7. **Docker-Ready** - Binds to 0.0.0.0 for containerization

### DevOps Concepts Demonstrated

- **Configuration Management:** Environment variables for different environments
- **Observability:** Health checks, uptime metrics, memory monitoring
- **API Design:** RESTful principles, proper status codes, JSON responses
- **Error Handling:** Graceful 404 handling with helpful messages
- **Documentation:** Self-documenting API with /api/docs endpoint
- **Scalability:** Async Node.js for high-concurrency handling

### Why Node.js for DevOps?

- **Async by Default:** Handles concurrent requests efficiently
- **Lightweight:** Small footprint, fast startup time
- **Popular:** Used by Netflix, LinkedIn, PayPal, Uber
- **Docker-Friendly:** Smaller container images vs Python/Java
- **Full-Stack:** Same language for frontend and backend
- **NPM Ecosystem:** Huge library of DevOps-related packages

### Author
**Your Name**
- Current: Cloud Infrastructure Engineer @ TCS
- Learning: DevOps, CI/CD, Cloud Native Technologies
- GitHub: [@Tharanga49](https://github.com/Tharanga49)
- LinkedIn: [Your LinkedIn]

### License
MIT License - Free to use for learning and commercial projects

---
**Status:** 🚧 Active Development | Day 1 Complete | Node.js REST API ✅
**Next Up:** Docker Containerization 