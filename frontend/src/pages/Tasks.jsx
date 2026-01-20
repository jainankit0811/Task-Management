import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { createTask, deleteTask, getTasks, updateTask } from '../services/api';

const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (currentUser) {
            setUser(currentUser);
        }
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const response = await getTasks();
            if (response.data.success) {
                setTasks(response.data.data);
            }
        } catch (err) {
            setError('Failed to fetch tasks. Make sure the backend is running at http://localhost:5000');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddTask = async (taskData) => {
        try {
            const response = await createTask(taskData);
            if (response.data.success) {
                setTasks([response.data.data, ...tasks]);
            }
        } catch (err) {
            alert('Error adding task');
            console.error(err);
        }
    };

    const handleUpdateTask = async (id, taskData) => {
        try {
            const response = await updateTask(id, taskData);
            if (response.data.success) {
                setTasks(tasks.map((t) => (t._id === id ? response.data.data : t)));
            }
        } catch (err) {
            alert('Error updating task');
            console.error(err);
        }
    };

    const handleDeleteTask = async (id) => {
        if (!window.confirm('Are you sure you want to delete this task?')) return;
        try {
            const response = await deleteTask(id);
            if (response.data.success) {
                setTasks(tasks.filter((t) => t._id !== id));
            }
        } catch (err) {
            alert('Error deleting task');
            console.error(err);
        }
    };

    const handleToggleStatus = async (task) => {
        const newStatus = task.status === 'pending' ? 'completed' : 'pending';
        handleUpdateTask(task._id, { status: newStatus });
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    return (
        <div className="tasks-page">
            <header className="tasks-header">
                <div className="header-container">
                    <h1>Task Manager</h1>
                    <div className="user-info">
                        <span>Welcome, <strong>{user?.name || 'User'}</strong></span>
                        <button onClick={handleLogout} className="btn-logout">Logout</button>
                    </div>
                </div>
            </header>

            <main className="tasks-main">
                <div className="container">
                    <section className="task-section-left">
                        <TaskForm onAdd={handleAddTask} />
                    </section>

                    <section className="task-section-right">
                        <h2>Your Tasks</h2>
                        {loading ? (
                            <div className="loading">Loading tasks...</div>
                        ) : error ? (
                            <div className="error-card">{error}</div>
                        ) : (
                            <TaskList
                                tasks={tasks}
                                onUpdate={handleUpdateTask}
                                onDelete={handleDeleteTask}
                                onToggleStatus={handleToggleStatus}
                            />
                        )}
                    </section>
                </div>
            </main>
        </div>
    );
};

export default Tasks;
