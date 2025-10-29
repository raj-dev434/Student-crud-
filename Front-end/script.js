
    const apiUrl = 'http://localhost:8080/students'; 

    async function fetchStudents() {
        try {
            const response = await fetch(apiUrl);
            if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
            const students = await response.json();
            const tableBody = document.getElementById('studentTable');
            tableBody.innerHTML = '';
            students.forEach(student => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${student.name}</td>
                    <td>${student.age}</td>
                    <td>${student.email}</td>
                    <td class="actions">
                        <button class="edit" onclick="editStudent('${student._id}', '${student.name}', ${student.age}, '${student.email}')">Edit</button>
                        <button class="delete" onclick="deleteStudent('${student._id}')">Delete</button>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        } catch (error) {
            console.error('Error fetching students:', error);
            alert('Failed to load students. Check console for details.');
        }
    }

    
    document.getElementById('studentForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = document.getElementById('studentId').value;
        const name = document.getElementById('name').value;
        const age = document.getElementById('age').value;
        const email = document.getElementById('email').value;

       // console.log('Submitting:', { id, name, age, email }); 

        if (id) {
            
            try {
                const response = await fetch(`${apiUrl}/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, age: Number(age), email })
                });
                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(`Update failed: ${errorData.message || response.status}`);
                }
                resetForm();
                fetchStudents();
                alert('Student updated successfully!');
            } catch (error) {
                console.error('Error updating student:', error);
                alert(`Failed to update student: ${error.message}`);
            }
        } else {
            
            try {
                const response = await fetch(apiUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, age: Number(age), email })
                });
                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(`Create failed: ${errorData.message || response.status}`);
                }
                resetForm();
                fetchStudents();
                alert('Student added successfully!');
            } catch (error) {
                console.error('Error adding student:', error);
                alert(`Failed to add student: ${error.message}`);
            }
        }
    });

    
    function editStudent(id, name, age, email) {
        //console.log('Editing student:', { id, name, age, email }); 
        document.getElementById('studentId').value = id;
        document.getElementById('name').value = name;
        document.getElementById('age').value = age;
        document.getElementById('email').value = email;
        document.getElementById('addBtn').style.display = 'none';
        document.getElementById('updateBtn').style.display = 'block';
        document.getElementById('cancelBtn').style.display = 'block';
    }

    
    async function deleteStudent(id) {
        if (confirm('Are you sure you want to delete this student?')) {
            try {
                const response = await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
                if (!response.ok) throw new Error(`Delete failed: ${response.status}`);
                fetchStudents();
                alert('Student deleted successfully!');
            } catch (error) {
                console.error('Error deleting student:', error);
                alert(`Failed to delete student: ${error.message}`);
            }
        }
    }

    
    function resetForm() {
        document.getElementById('studentId').value = '';
        document.getElementById('name').value = '';
        document.getElementById('age').value = '';
        document.getElementById('email').value = '';
        document.getElementById('addBtn').style.display = 'block';
        document.getElementById('updateBtn').style.display = 'none';
        document.getElementById('cancelBtn').style.display = 'none';
    }


    document.getElementById('cancelBtn').addEventListener('click', resetForm);

    
    fetchStudents();