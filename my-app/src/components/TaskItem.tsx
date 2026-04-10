import { useState, useEffect } from "react";

type TaskItemProps = { // הגדרה מה רכיב TASKITEM מקבל
  id: number;
  title: string;
  description: string;
  completed: boolean;
  onToggle: () => void; // פונקציה שמופעלת כשאני משנה את מצב המשימה
  onDelete: () => void; // פונקציה שמופעלת כדי למחוק משימה
  onEdit: () => void; // פונקציה שמופעלת כשלוחצים על כפתור עריכה
};

export function TaskItem({ id, title, description, completed, onToggle, onDelete, onEdit }: TaskItemProps) { 
  // יצירת רכיב + קבלת פרמטרים + מוודא שהפרמטרים נכונים

  const [clicked, setClicked] = useState(false); // STATE, משנה את הערך של הקליק על הלב
  const [falling, setFalling] = useState(false); // STATE, אחראי על אנימציית נפילה של משימה

  useEffect(() => {
    if (completed) { // בודק האם המשימה הושלמה
      setFalling(true); // מפעיל אנימציה של נפילה
      const timeout = setTimeout(() => setFalling(false), 300); // מחזיר לFALSE אחרי 300ms
      return () => clearTimeout(timeout);  
    }
  }, [completed]); // רץ כל פעם שCOMPLETE משתנה 

  return ( 
    <div 
      className={`task-item ${clicked ? "clicked" : ""} ${falling ? "falling" : ""} ${completed ? "completed" : ""}`}
    >
      {/* הצגת תוכן המשימה */}
      <div>
        <h3 className={completed ? "strike" : ""}>{title}</h3>
        <p className={completed ? "strike" : ""}>{description}</p>
      </div>

      {/* לב להשלמה */}
      <label>
        <span
          onClick={() => {
            onToggle(); // פונקציה לשינוי מצב המשימה
            setClicked(true);
            setTimeout(() => setClicked(false), 300); // מחזיר לFALSE
          }}
          className={`heart-btn ${clicked ? "clicked" : ""}`}
        >
          {completed ? "❤️" : "💔"} {/* לב שבור/לב מלא */}
        </span>
      </label>

      {/* כפתור למחיקה */}
      <button
        onClick={onDelete} // פונקציה שמגיעה מההורה למחיקה
        style={{
          marginLeft: "10px",
          color: "#8B0000",
          fontSize: "20px",
          fontFamily: "'Brush Script MT', cursive",
          border: "none",
          background: "transparent",
          cursor: "pointer"
        }}
      >
        ❌ 
      </button>

      {/* כפתור לעריכה */}
      <button
        className="edit-btn"
        onClick={onEdit} // קורא לפונקציה מההורה לפתיחת Modal
      >
        ✏️
      </button>
    </div>
  );
}