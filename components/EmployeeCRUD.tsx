'use client';
import { useEffect, useState } from 'react';
import { addDoc, collection, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '@/firebase/firebase.config';

interface Employee {
  id: string;
  name: string;
  position: string;
  department: string;
}

export default function EmployeeCRUD() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [name, setName] = useState('');
  const [position, setPosition] = useState('');
  const [department, setDepartment] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch from Firebase
  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const snapshot = await getDocs(collection(db, 'empleados'));
      const empData = snapshot.docs.map((doc) => ({
        id: doc.id,
        name: doc.data().name,
        position: doc.data().position,
        department: doc.data().department,
      }));
      setEmployees(empData);
    } catch (error) {
      console.error("Error fetching employees:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !position || !department) return;
    
    try {
      await addDoc(collection(db, 'empleados'), { name, position, department });
      setName('');
      setPosition('');
      setDepartment('');
      fetchEmployees();
    } catch (error) {
      console.error("Error adding employee: ", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!id) return;
    if (confirm("Are you sure you want to delete this employee?")) {
      try {
        await deleteDoc(doc(db, 'empleados', id));
        fetchEmployees();
      } catch (error) {
        console.error("Error deleting employee: ", error);
      }
    }
  };

  const handleEdit = async (employee: Employee) => {
    const newPosition = prompt("Enter new position:", employee.position);
    if (newPosition === null) return;
    
    const newDepartment = prompt("Enter new department:", employee.department);
    if (newDepartment === null) return;

    try {
      await updateDoc(doc(db, 'empleados', employee.id), {
        position: newPosition || employee.position,
        department: newDepartment || employee.department
      });
      fetchEmployees();
    } catch (error) {
      console.error("Error updating employee: ", error);
    }
  };

  return (
    <div className="glass-panel">
      <form onSubmit={handleAdd} className="form-group">
        <input 
          type="text" 
          placeholder="Name" 
          className="input-field" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required
        />
        <input 
          type="text" 
          placeholder="Position" 
          className="input-field" 
          value={position} 
          onChange={(e) => setPosition(e.target.value)} 
          required
        />
        <input 
          type="text" 
          placeholder="Department" 
          className="input-field" 
          value={department} 
          onChange={(e) => setDepartment(e.target.value)} 
          required
        />
        <button type="submit" className="btn btn-primary">
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"></path></svg>
          Add 
        </button>
      </form>

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          <p style={{marginTop: '1rem'}}>Loading Database...</p>
        </div>
      ) : (
        <ul className="employee-list">
          {employees.length === 0 ? (
            <div className="empty-state">No employees found. Add one to get started!</div>
          ) : (
            employees.map((emp) => (
              <li key={emp.id} className="employee-card">
                <div className="employee-info">
                  <h3>{emp.name}</h3>
                  <p>
                    {emp.position} <span className="badge">{emp.department}</span>
                  </p>
                </div>
                <div className="employee-actions">
                  <button className="btn btn-sm btn-warning" onClick={() => handleEdit(emp)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(emp.id)}>Delete</button>
                </div>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
