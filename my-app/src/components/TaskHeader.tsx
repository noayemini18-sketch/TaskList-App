// החלק העליון  של האתר - הכותרת, החיפוש ועפתור ההוספה //*

type Props = {
    searchTerm: string;
    setSearchTerm: (value: string) => void;
    onOpenAdd: () => void;
  };
  
  export function TaskHeader({
    searchTerm,
    setSearchTerm,
    onOpenAdd,
  }: Props) {
    return (
      <div>
        <h2 className="tasklist-title">TASK LIST</h2>
  
        <input
          type="text"
          placeholder="Search task..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
  
        <button
          className="add-task-btn"
          onClick={onOpenAdd}
        >
          ADD TASK
        </button>
      </div>
    );
  }