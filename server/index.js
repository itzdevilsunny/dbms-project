require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
app.use(cors());
app.use(express.json());

// Postgres Configuration
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
});

// Gemini AI Configuration
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// 1. Skill Match Endpoint (PostgreSQL adaptation)
app.get('/api/recruiter/matches/:internshipId', async (req, res) => {
    const { internshipId } = req.params;

    const query = `
        SELECT s.Student_ID, s.Name, s.Email, 
        ROUND((COUNT(ss.Skill_ID) * 100.0 / (SELECT COUNT(*) FROM Internship_Skills WHERE Internship_ID = $1)), 0) as skillMatch
        FROM Students s
        JOIN Student_Skills ss ON s.Student_ID = ss.Student_ID
        JOIN Internship_Skills ins ON ss.Skill_ID = ins.Skill_ID
        WHERE ins.Internship_ID = $2
        GROUP BY s.Student_ID, s.Name, s.Email
        ORDER BY skillMatch DESC
    `;

    try {
        const { rows } = await pool.query(query, [internshipId, internshipId]);
        res.json(rows);
    } catch (error) {
        console.error("Database query error:", error.message);
        res.status(500).json({ error: "Database matching failed. Please check connection." });
    }
});

// 2. Gemini AI "Smart Insight" Endpoint
app.post('/api/ai/insight', async (req, res) => {
    const { studentName, skillMatch, roleName } = req.body;
    
    if (!studentName || !skillMatch || !roleName) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const prompt = `As an expert technical recruiter, write a concise 2-sentence insight on a candidate named "${studentName}" who has a ${skillMatch}% skill match for the "${roleName}" internship role. Make it professional and highlight their strong potential.`;
        
        const result = await model.generateContent(prompt);
        res.json({ insight: result.response.text() });
    } catch (error) {
        if (error.status === 404) {
             res.status(404).json({ error: "Gemini Model not found or API key lacks access to this model." });
        } else {
             res.status(500).json({ error: "Failed to generate AI insight." });
        }
    }
});

// 3. Get Available Internships Endpoint
app.get('/api/internships', async (req, res) => {
    try {
        const { rows } = await pool.query('SELECT * FROM Internships WHERE Status = $1', ['Verified']);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database Error" });
    }
});

// 4. Student Workflow: Multi-Step Application Endpoint
app.post('/api/apply', async (req, res) => {
    const { student_id, internship_id } = req.body;
    
    try {
        // Checking for existing application to enforce unique constraint
        const { rows: existing } = await pool.query(
            'SELECT * FROM Applications WHERE Student_ID = $1 AND Internship_ID = $2', 
            [student_id, internship_id]
        );
        
        if (existing.length > 0) return res.status(400).json({ error: "Already applied!" });

        await pool.query(
            'INSERT INTO Applications (Student_ID, Internship_ID, Applied_Date, Status) VALUES ($1, $2, CURRENT_DATE, $3)',
            [student_id, internship_id, 'Pending']
        );
        res.json({ success: "Application submitted to SkillSync database!" });
    } catch (err) {
        console.error(err);
        res.status(500).send("Database Error");
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`SkillSync Backend Server running on http://localhost:${PORT}`);
});
