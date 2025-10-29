import { Router } from "express";

Router.post('/students', async (req, res) => {
    try {
        console.log('POST /students:', req.body); // Debug log
        const { name, age, email } = req.body;
        const student = new Student({ name, age, email });
        await student.save();
        res.status(201).json(student);
    } catch (err) {
        console.error('POST error:', err);
        res.status(400).json({ message: err.message });
    }
});

