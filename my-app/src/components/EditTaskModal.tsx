// קובץ חלון קופץ לעדכון משימה //*

type Props = {
    isOpen: boolean;
    onClose: () => void;
    editTitle: string;
    setEditTitle: (v: string) => void;
    editDescription: string;
    setEditDescription: (v: string) => void;
    onSave: () => void;
  };
  
  export function EditTaskModal({
    isOpen,
    onClose,
    editTitle,
    setEditTitle,
    editDescription,
    setEditDescription,
    onSave,
  }: Props) {
    if (!isOpen) return null;
  
    return (
      <div className="modal-overlay">
        <div className="modal-content">
  
          <button className="close-btn" onClick={onClose}>
            ✖
          </button>
  
          <h3>Edit Task</h3>
  
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Title"
          />
  
          <input
            type="text"
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            placeholder="Description"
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