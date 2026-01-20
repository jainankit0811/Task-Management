import { useState } from 'react';

const TaskForm = ({ onAdd }) => {
    const [task, setTask] = useState({
        title: '',
        description: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!task.title.trim()) {
            alert('Task title is required');
            return;
        }
        onAdd(task);
        setTask({ title: '', description: '' });
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <h3>Add New Task</h3>
            <div className="form-group">
                <input
                    type="text"
                    placeholder="Task Title (required)"
                    value={task.title}
                    onChange={(e) => setTask({ ...task, title: e.target.value })}
                    required
                />
            </div>
            <div className="form-group">
                <textarea
                    placeholder="Task Description (optional)"
                    value={task.description}
                    onChange={(e) => setTask({ ...task, description: e.target.value })}
                />
            </div>
            <button type="submit" className="btn-primary">Add Task</button>
        </form>
    );
};

export default TaskForm;
