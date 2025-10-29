const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const port = 8080;


app.use(cors());
app.use(express.json());


mongoose.connect('mongodb://localhost:27017/studentDB', {
    // useNewUrlParser: true,
    // useUnifiedTopology: true
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));


const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true, min: 1 },
    email: { type: String, required: true, unique: true }
});

const Student = mongoose.model('Student', studentSchema);

// CRUD Routes

// Create Student
app.post('/students', async (req, res) => {
    try {
       // console.log('POST /students:', req.body); 
        const { name, age, email } = req.body;
        const student = new Student({ name, age, email });
        await student.save();
        res.status(201).json(student);
    } catch (err) {
        console.error('POST error:', err);
        res.status(400).json({ message: err.message });
    }
});

// Read All Students
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();
        //console.log('GET /students: Fetched', students.length, 'students'); // Debug log
        res.json(students);
    } catch (err) {
        console.error('GET error:', err);
        res.status(500).json({ message: err.message });
    }
});
app.put('/students/:id', async (req, res) => {
    try {
      //  console.log('PUT /students/:id:', req.params.id, req.body);
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid student ID' });
        }
        const { name, age, email } = req.body;
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { name, age, email },
            { new: true, runValidators: true }
        );
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json(student);
    } catch (err) {
        console.error('PUT error:', err);
        res.status(400).json({ message: err.message });
    }
});


// Update Student
// app.put('/students/:id', async (req, res) => {
//     try {
//         console.log('PUT /students/:id:', req.params.id, req.body); // Debug log
//         const { name, age, email } = req.body;
//         if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
//             return res.status(400).json({ message: 'Invalid student ID' });
//         }
//         const student = await Student.findByIdAndUpdate(
//             req.params.id,
//             { name, age, email },
//             { new: true, runValidators: true }
//         );
//         if (!student) {
//             return res.status(404).json({ message: 'Student not found' });
//         }
//         res.json(student);
//     } catch (err) {
//         console.error('PUT error:', err);
//         res.status(400).json({ message: err.message });
//     }
// });

// Delete Student
app.delete('/students/:id', async (req, res) => {
    try {
        //console.log('DELETE /students/:id:', req.params.id); // Debug log
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid student ID' });
        }
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json({ message: 'Student deleted' });
    } catch (err) {
        console.error('DELETE error:', err);
        res.status(500).json({ message: err.message });
    }
});

// Start server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
