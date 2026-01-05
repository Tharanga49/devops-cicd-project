// Import required modules
const express = require('express');

// Initialize Express app
const app = express();

// Get port from environment variable or default to 5000
const PORT = process.env.PORT || 5000;
const APP_VERSION = process.env.APP_VERSION || 'v1.0.0';
const ENVIRONMENT = process.env.ENVIRONMENT || 'development';

// Middleware to parse JSON requests
app.use(express.json());

// ============================================
// ROUTES / ENDPOINTS
// ============================================

/**
 * Main endpoint - Returns welcome message with environment info
 * GET /
 */
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to My DevOps Learning Journey!',
        application: 'Node.js Express Demo App',
        version: APP_VERSION,
        environment: ENVIRONMENT,
        timestamp: new Date().toISOString(),
        status: 'running',
        endpoints: {
            main: '/',
            health: '/health',
            info: '/api/info'
        }
    });
});

/**
 * Health check endpoint - Used by Kubernetes and load balancers
 * GET /health
 */
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy',
        service: 'devops-demo-app',
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        memory: {
            used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + ' MB',
            total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024) + ' MB'
        }
    });
});

/**
 * Application information endpoint
 * GET /api/info
 */
app.get('/api/info', (req, res) => {
    res.status(200).json({
        app_name: 'DevOps CI/CD Demo',
        description: 'Learning CI/CD, Docker, Kubernetes, and Cloud Infrastructure',
        technologies: [
            'Node.js',
            'Express.js',
            'Docker',
            'Kubernetes',
            'Jenkins',
            'Terraform',
            'AWS'
        ],
        author: 'Tharanga',
        github: 'https://github.com/Tharanga49/devops-cicd-project',
        documentation: '/api/docs'
    });
});

/**
 * API documentation endpoint
 * GET /api/docs
 */
app.get('/api/docs', (req, res) => {
    res.status(200).json({
        endpoints: [
            {
                path: '/',
                method: 'GET',
                description: 'Main endpoint with application info'
            },
            {
                path: '/health',
                method: 'GET',
                description: 'Health check for monitoring and orchestration'
            },
            {
                path: '/api/info',
                method: 'GET',
                description: 'Application metadata and technologies'
            },
            {
                path: '/api/docs',
                method: 'GET',
                description: 'API documentation (this endpoint)'
            }
        ]
    });
});

/**
 * 404 handler - Catches all undefined routes
 */
app.use((req, res) => {
    res.status(404).json({
        error: 'Not Found',
        message: `Cannot ${req.method} ${req.path}`,
        availableEndpoints: ['/', '/health', '/api/info', '/api/docs']
    });
});

// ============================================
// START SERVER
// ============================================

app.listen(PORT, '0.0.0.0', () => {
    console.log('=================================');
    console.log('🚀 Server Started Successfully!');
    console.log('=================================');
    console.log(`📍 Environment: ${ENVIRONMENT}`);
    console.log(`📦 Version: ${APP_VERSION}`);
    console.log(`🌐 Server running on: http://localhost:${PORT}`);
    console.log(`❤️  Health check: http://localhost:${PORT}/health`);
    console.log(`📚 API Info: http://localhost:${PORT}/api/info`);
    console.log('=================================');
    console.log('Press CTRL+C to stop the server');
    console.log('=================================');
});