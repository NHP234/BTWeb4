import axios from 'axios';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';

function App() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [stuClass, setStuClass] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortAsc, setSortAsc] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/api/students')
      .then(response => setStudents(response.data))
      .catch(error => console.error("Lỗi khi fetch danh sách:", error));
  }, []);

  const handleAddStudent = (e) => {
    e.preventDefault();
    const newStu = { name, age: Number(age), class: stuClass };
    axios.post('http://localhost:5000/api/students', newStu)
      .then(res => {
        console.log("Đã thêm:", res.data);
        // Cập nhật state students để hiển thị luôn học sinh mới:
        setStudents(prev => [...prev, res.data]);
        // Xóa nội dung form sau khi thêm thành công
        setName(""); 
        setAge(""); 
        setStuClass("");
      })
      .catch(err => console.error("Lỗi khi thêm:", err));
  };

  const handleDelete = (s_id) => {
    axios.delete(`http://localhost:5000/api/students/${s_id}`)
      .then(res => {
        console.log("Đã xóa:", res.data);
        // Cập nhật state để xóa học sinh khỏi danh sách
        setStudents(prev => prev.filter(student => student._id !== s_id));
      })
      .catch(err => console.error("Lỗi khi xóa:", err));
  };

  return (
    <>
      <h1>Quản lý Học sinh</h1>
      
      <form onSubmit={handleAddStudent}>
        <input 
          type="text" 
          placeholder="Họ tên" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required 
        />
        <input 
          type="number" 
          placeholder="Tuổi" 
          value={age} 
          onChange={(e) => setAge(e.target.value)} 
          required 
        />
        <input 
          type="text" 
          placeholder="Lớp" 
          value={stuClass} 
          onChange={(e) => setStuClass(e.target.value)} 
          required 
        />
        <button type="submit">Thêm học sinh</button>
      </form>

      <h2>Danh sách Học sinh</h2>
      
      <input 
        type="text" 
        placeholder="Tìm kiếm theo tên..." 
        value={searchTerm} 
        onChange={(e) => setSearchTerm(e.target.value)} 
      />
      
      <button onClick={() => setSortAsc(prev => !prev)}>
        Sắp xếp theo tên: {sortAsc ? 'A → Z' : 'Z → A'}
      </button>
      
      <table>
        <thead>
          <tr>
            <th>Họ tên</th>
            <th>Tuổi</th>
            <th>Lớp</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {students
            .filter(student => student.name.toLowerCase().includes(searchTerm.toLowerCase()))
            .sort((a, b) => {
              if (a.name < b.name) return sortAsc ? -1 : 1;
              if (a.name > b.name) return sortAsc ? 1 : -1;
              return 0;
            })
            .map(student => (
              <tr key={student._id}>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.class}</td>
                <td>
                  <button onClick={() => navigate(`/edit/${student._id}`)}>Sửa</button>
                  <button onClick={() => handleDelete(student._id)}>Xóa</button>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </>
  )
}

export default App
