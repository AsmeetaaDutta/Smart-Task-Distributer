import { useState, useEffect } from 'react';
import axios from 'axios';

const AddAgentForm = () => {
  const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '' });
  const [agents, setAgents] = useState([]);

  
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const fetchAgents = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Login required to fetch agents');
        return;
      }

      const res = await axios.get('http://localhost:5000/api/agents', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setAgents(res.data);
    } catch (err) {
      console.error('Error fetching agents:', err);
    }
  };

  // ✅ Submit new agent
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Please log in first.');
        return;
      }

      await axios.post('http://localhost:5000/api/agents', form, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      alert('Agent added!');
      setForm({ name: '', email: '', mobile: '', password: '' });
      fetchAgents(); // 🔄 refresh list
    } catch (err) {
      console.error(err);
      if (err.response?.status === 409) {
        alert("Agent already exists");
      } else {
        alert("Error adding agent");
      }
    }
  };

  useEffect(() => {
    fetchAgents();
  }, []);

  return (
    <div className="card p-6 shadow-lg">
      <h3 className="text-xl font-semibold mb-4">Add New Agent</h3>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="form-group">
            <label className="label">Name</label>
            <input
              type="text"
              className="input input-bordered w-full"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label className="label">Email</label>
            <input
              type="email"
              className="input input-bordered w-full"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label className="label">Mobile (+91...)</label>
            <input
              type="tel"
              className="input input-bordered w-full"
              name="mobile"
              value={form.mobile}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label className="label">Password</label>
            <input
              type="password"
              className="input input-bordered w-full"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <button type="submit" className="btn btn-primary mt-4">Add Agent</button>
      </form>

      {/* ✅ Agent List Below */}
      <div className="mt-10">
        <h2 className="text-lg font-semibold mb-3">Agent List</h2>
        {agents.length === 0 ? (
          <p className="text-gray-500">No agents found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr className="bg-base-200">
                  <th>Name</th>
                  <th>Email</th>
                  <th>Mobile</th>
                </tr>
              </thead>
              <tbody>
                {agents.map((agent) => (
                  <tr key={agent._id}>
                    <td>{agent.name}</td>
                    <td>{agent.email}</td>
                    <td>{agent.mobile}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddAgentForm;
