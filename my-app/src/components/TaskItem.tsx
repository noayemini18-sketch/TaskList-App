// TASKITEM - ניהול משימה אחת 

import { useState, useEffect } from "react";

type TaskItemProps = { // הגדרה מה רכיב TASKITEM מקבל
  id: number;
  title: string;
  description: string;
  completed: boolean;
  onToggle: () => void; // פונקציה שמקבלת כלום ומחזירה כלום. מופעלת כשאני משנה את מצב המשימה
  onDelete: () => void; // פונקציה שמופעלת כדי למחוק משימה
  onEdit: (id: number, title: string, description: string) => void; // פונקציה שמופעלת בעריכת משימה
};

export function TaskItem({ id, title, description, completed, onToggle, onDelete, onEdit }: TaskItemProps) { // יצירת רכיב + קבלת פרמטרים + מוודא שהפרמטרים נכונים

  const [clicked, setClicked] = useState(false); // STATE, פונקציה שמשנה את הערך של הקליק
  const [falling, setFalling] = useState(false); // STATE, אחראי על האנימציה של הנפילות
  const [editing, setEditing] = useState(false); // STATE, פונקציה שעוברים למצב עריכה
  const [editTitle, setEditTitle] = useState(title); // STATE, שינוי ערך הכותרת של המשימה
  const [editDescription, setEditDescription] = useState(description); // משנה את הערך של תיאור המשימה בזמן שהמשתמש משנה אותן

  useEffect(() => {
    if (completed) { // בודק האם המשימה הושלמה
      setFalling(true); // מפעיל אנימציה של נפילה
      const timeout = setTimeout(() => setFalling(false), 300); // סופר את הזמן של הנפילה ומחזיר לFAKSE
      return () => clearTimeout(timeout);  
    }
  }, [completed]); // רץ כל פעם שCOMPLETE משתנה 

  const saveEdit = () => { // פונקציה שמטרתה לשמור את העריכה של המשימה
    onEdit(id, editTitle, editDescription); // ההורה מקבל את המידע החדש ומעדכן את המשימה
    setEditing(false); // אומר שהמשימה לא נמצאת יותר במצב עריכה
  };

  return ( 
    <div 
      className={`task-item ${clicked ? "clicked" : ""} ${falling ? "falling" : ""} ${completed ? "completed" : ""}`}
    >
      {editing ? (
        <div>
          <input value={editTitle} onChange={e => setEditTitle(e.target.value)} />
          <input value={editDescription} onChange={e => setEditDescription(e.target.value)} />
          <button onClick={saveEdit}>שמור</button>
        </div>
      ) : (
        <div>
          <h3 className={completed ? "strike" : ""}>{title}</h3>
          <p className={completed ? "strike" : ""}>{description}</p>
        </div>
      )}

      {/* לב להשלמה */}
      <label>
        <span
          onClick={() => {
            onToggle(); // פונקציה שמגיעה מההורה לשינוי מצב הפונקציה
            setClicked(true);
            setTimeout(() => setClicked(false), 300); // מחזיר לFALSE
          }}
          className={`heart-btn ${clicked ? "clicked" : ""}`}
        >
          {completed ? "❤️" : "💔"} {/* לב שבור כהה יותר */}
        </span>
      
      </label>

      {/* כפתור למחיקה */}
      <button
        onClick={onDelete} // פונקציה שמגיעה מההורה למחיקת המשימה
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
      {!editing && (
      <button
        className="edit-btn"
        onClick={() => setEditing(true)}
      >
      ✏️
      </button>
      )}
      </div>
  );
}
