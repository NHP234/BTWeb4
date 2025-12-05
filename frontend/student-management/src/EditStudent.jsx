import axios from 'axios';
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [stuClass, setStuClass] = useState("");

  useEffect(() => {
    axios.get(`http://localhost:5000/api/students/${id}`)
      .then(res => {
        setName(res.data.name);
        setAge(res.data.age);
        setStuClass(res.data.class);
      })
      .catch(err => console.error(err));
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:5000/api/students/${id}`, {
      name, age: Number(age), class: stuClass
    })
      .then(res => {
        console.log("Đã cập nhật:", res.data);
        // Có thể điều hướng về trang chủ hoặc cập nhật state global
        navigate("/");
      })
      .catch(err => console.error("Lỗi khi cập nhật:", err));
  };

  return (
    <div>
      <h1>Sửa thông tin học sinh</h1>
      <form onSubmit={handleUpdate}>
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
        <button type="submit">Cập nhật</button>
        <button type="button" onClick={() => navigate('/')}>Hủy</button>
      </form>
    </div>
  );
}

export default EditStudent;
