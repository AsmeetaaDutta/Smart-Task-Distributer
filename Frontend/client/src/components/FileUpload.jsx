import { useState } from 'react';
import axios from 'axios';

const FileUpload = () => {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a file");

    const formData = new FormData();
    formData.append('file', file);

    const token = localStorage.getItem('token');

    try {
      await axios.post('http://localhost:5000/api/upload', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      alert('✅ File uploaded and tasks distributed!');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || '❌ Upload failed');
    }
  };

  return (
    <div className="card p-6 shadow-lg">
      <h3 className="text-xl font-semibold mb-4">Upload CSV List</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group mb-4">
          <input
            type="file"
            accept=".csv,.xlsx,.xls"
            className="input input-bordered w-full"
            onChange={handleFileChange}
          />
        </div>
        <button type="submit" className="btn btn-primary">Upload & Distribute</button>
      </form>
    </div>
  );
};

export default FileUpload;
