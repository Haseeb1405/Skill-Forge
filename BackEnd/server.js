// BackEnd/server.js
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());
app.use(cors());

const JWT_SECRET = 'skillforge_master_jwt_secret_2026';

// Rich In-Memory Database with Pre-loaded Data for Instant Demo Polish
const users = [
    { email: 'student@demo.com', password: 'password123', role: 'Student' }
];

const profiles = {
    'student@demo.com': {
        name: 'Alex Mercer',
        email: 'student@demo.com',
        education: 'BS Computer Science - Final Year',
        targetRole: 'AI Engineer',
        skills: ['Python', 'HTML/CSS', 'JavaScript', 'Git'],
        experienceLevel: 'Intermediate',
        certifications: ['Python for Beginners - Coursera'],
        projects: [
            { title: 'Portfolio Website', tech: 'HTML, CSS, JS', link: 'https://github.com' }
        ]
    }
};

const skillAssessments = {
    'Python': [
        { id: 1, question: 'What is a lambda function in Python?', options: ['Anonymous function', 'Loop structure', 'Class method', 'Variable type'], answer: 0 },
        { id: 2, question: 'Which keyword is used for exception handling?', options: ['catch', 'try', 'except', 'handle'], answer: 2 }
    ],
    'Web Development': [
        { id: 1, question: 'What does CSS stand for?', options: ['Cascading Style Sheets', 'Computer Style Syntax', 'Creative Sheet System', 'Control Style Sheets'], answer: 0 }
    ]
};

// ==================== AUTHENTICATION ENDPOINTS ====================

// User Registration
app.post('/api/register', (req, res) => {
    const { name, email, password, role } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    const existingUser = users.find(u => u.email === email);
    if (existingUser) return res.status(400).json({ error: 'User already exists' });

    users.push({ email, password, role: role || 'Student' });
    profiles[email] = {
        name: name || 'New Student',
        email,
        education: 'Undergraduate',
        targetRole: 'Full Stack Developer',
        skills: [],
        experienceLevel: 'Beginner',
        certifications: [],
        projects: []
    };

    const token = jwt.sign({ email, role: role || 'Student' }, JWT_SECRET, { expiresIn: '24h' });
    res.status(201).json({ message: 'Account created successfully', token, user: { name, email, role: role || 'Student' } });
});

// User Login
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return res.status(401).json({ error: 'Invalid email or password' });

    const token = jwt.sign({ email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '24h' });
    const profile = profiles[email] || {};

    res.json({
        message: 'Login successful',
        token,
        user: { email: user.email, role: user.role, name: profile.name || 'Student' }
    });
});

// ==================== PROFILE MANAGEMENT ====================

// Get Full Profile
app.get('/api/profile/:email', (req, res) => {
    const profile = profiles[req.params.email];
    if (!profile) return res.status(404).json({ error: 'Profile not found' });
    res.json(profile);
});

// Update Profile
app.put('/api/profile/:email', (req, res) => {
    const { email } = req.params;
    if (!profiles[email]) profiles[email] = { email };

    profiles[email] = { ...profiles[email], ...req.body };
    res.json({ message: 'Profile updated successfully', profile: profiles[email] });
});

// ==================== ASSESSMENTS & ANALYTICS ====================

// Get Assessment Questions by Topic
app.get('/api/assessment/:topic', (req, res) => {
    const questions = skillAssessments[req.params.topic] || [];
    res.json({ topic: req.params.topic, questions });
});

// Submit Assessment Score
app.post('/api/assessment/submit', (req, res) => {
    const { email, topic, score, total } = req.body;
    const percentage = Math.round((score / total) * 100);

    if (profiles[email]) {
        if (!profiles[email].assessmentHistory) profiles[email].assessmentHistory = [];
        profiles[email].assessmentHistory.push({ topic, score: percentage, date: new Date().toISOString() });
    }

    res.json({
        message: 'Assessment recorded',
        score: percentage,
        passed: percentage >= 70,
        feedback: percentage >= 70 ? 'Excellent proficiency demonstrated!' : 'Review recommended topics to improve.'
    });
});

// ==================== HEALTH & GATEWAY ROUTE ====================
app.get('/api/health', (req, res) => {
    res.json({ status: 'Online', service: 'SkillForge-Core-Backend', timestamp: new Date() });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`================================================`);
    console.log(`🚀 SKILLFORGE BACKEND SERVICE LIVE ON PORT ${PORT}`);
    console.log(`================================================`);
});