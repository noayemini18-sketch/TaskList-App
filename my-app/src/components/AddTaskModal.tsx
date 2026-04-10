// חלון קופץ להוספת משימה //*

type Props = {
    isOpen: boolean;
    onClose: () => void;
    newTask: string;
    setNewTask: (v: string) => void;
    newDescription: string;
    setNewDescription: (v: string) => void;
    onSave: () => void;
  };
  
  export function AddTaskModal({
    isOpen,
    onClose,
    newTask,
    setNewTask,
    newDescription,
    setNewDescription,
    onSave,
  }: Props) {
    if (!isOpen) return null;
  
    return (
      <div className="modal-overlay">
        <div className="modal-content">
  
          <button className="close-btn" onClick={onClose}>
            ✖
          </button>
  
          <h2 className="modal-title">ADD TASK</h2>
  
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="~ Enter task title"
          />
  
          <input
            type="text"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            placeholder="~ Add more details"
          />
  
          <div className="modal-buttons">
            <button className="save-btn" onClick={onSave}>
              Save
            </button>
  
            <button className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
  
        </div>
      </div>
    );
  }