import { useState } from 'react';

const TaskItem = ({ task, onUpdate, onDelete, onToggleStatus }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editedTask, setEditedTask] = useState({
        title: task.title,
        description: task.description,
    });

    const handleUpdate = () => {
        if (!editedTask.title.trim()) {
            alert('Title is required');
            return;
        }
        onUpdate(task._id, editedTask);
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <div className="task-item editing">
                <input
                    type="text"
                    value={editedTask.title}
                    onChange={(e) => setEditedTask({ ...editedTask, title: e.target.value })}
                    className="edit-input"
                />
                <textarea
                    value={editedTask.description}
                    onChange={(e) => setEditedTask({ ...editedTask, description: e.target.value })}
                    className="edit-textarea"
                />
                <div className="task-actions">
                    <button onClick={handleUpdate} className="btn-save">Save</button>
                    <button onClick={() => setIsEditing(false)} className="btn-cancel">Cancel</button>
                </div>
            </div>
        );
    }

    return (
        <div className={`task-item ${task.status === 'completed' ? 'completed' : ''}`}>
            <div className="task-main-content">
                <div className="task-check-container">
                    <button
                        onClick={() => onToggleStatus(task)}
                        className={`status-toggle-btn ${task.status}`}
                        title={`Mark as ${task.status === 'pending' ? 'completed' : 'pending'}`}
                    >
                        {task.status === 'completed' ? '✓' : ''}
                    </button>
                </div>
                <div className="task-text-content">
                    <div className="task-header">
                        <h3 className="task-title">
                            {task.title}
                        </h3>
                        <span className={`status-badge ${task.status}`}>
                            {task.status}
                        </span>
                    </div>
                    <p className="task-description">{task.description}</p>
                </div>
            </div>
            <div className="task-actions">
                <button onClick={() => setIsEditing(true)} className="btn-edit">Edit</button>
                <button onClick={() => onDelete(task._id)} className="btn-delete">Delete</button>
            </div>
        </div>
    );
};

export default TaskItem;
