import { useEffect, useState } from 'react';
import AddAgentForm from '../components/AddAgentForm';
import FileUpload from '../components/FileUpload';
import TaskList from '../components/TaskList';

const Dashboard = () => {
  const [agents, setAgents] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/agents')
      .then((res) => res.json())
      .then((data) => {
        console.log(data); 
        setAgents(data);   
      })
      .catch((err) => console.error('Error fetching agents:', err));
  }, []);

  return (
    <div className='p-6'>
      <h1 className='text-2xl font-bold text-center mb-6'>Admin Dashboard</h1>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
        <AddAgentForm />
        <FileUpload />
      </div>

      <TaskList/>
    </div>
  );
};

export default Dashboard;
