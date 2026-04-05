// TASKLIST - ניהול כל המשימות 

import { useState, useEffect } from "react"; // מייבא HOOK למימוש פעולות בREACT
import { TaskItem } from "./TaskItem"; // מייצג כל משימה בנפרד

type Task = { // הגדרה איך נראה אובייקט של משימה 
  id: number;
  title: string;
  description: string;
  completed: boolean;
};

export function TaskList() {  // מחזיק את המידע ומאפשר לשנות אותו בזמן אמת
  const [tasks, setTasks] = useState<Task[]>([]); // רשימת כל המשימות
  const [isLoading, setIsLoading] = useState(false); // מצב טעינה
  const [newTask, setNewTask] = useState(""); // שדה להזנת שם המשימה
  const [newDescription, setNewDescription] = useState(""); // שדה להזנת תיאור המשימה

  // פונקציה להוספת משימה חדשה
  const handleAddTask = async () => {
    if (!newTask) return; // מונע הוספה של שדה ריק

    try {
      const res = await fetch("http://localhost:3000/tasks", { // שולח בקשת POST לשרת 
        method: "POST",
        headers: { "Content-Type": "application/json" }, // אומר לשרת שאנחנו שולחים JSON
        body: JSON.stringify({ title: newTask, description: newDescription, completed: false }), // מוסיף גם את התיאור
      });

      const createdTask = await res.json(); // מקבלים את המשימה עם ה-ID מה־DB
      setTasks(prev => [...prev, createdTask]); // מעדכנים את הSTATE של רשימת המשימות כדי שהמשימה תופיע ישר על המסך
      setNewTask(""); // מרוקנים את שדה הכותרת
      setNewDescription(""); // מרוקנים את שדה התיאור
    } catch (err) {
      console.error(err);
    }
  };

  // useEffect לטעינת כל המשימות מהשרת בזמן טעינה
  useEffect(() => { 
    const fetchTasks = async () => { 
      try {
        setIsLoading(true); // תחילת טעינה 
        const res = await fetch("http://localhost:3000/tasks"); // פנייה לשרת, בקשת GET
        if (!res.ok) {
          throw new Error(`SERVER ERROR: ${res.status}`); // בדיקה אם השרת החזיר תשובה תקינה
        }
        const data = await res.json(); // המרת JSON ל-JAVASCRIPT
        setTasks(data); //  שומר את הנתונים בSTATE עם הנתונים שהתקבלו 
      } catch (err) {
        console.error(err); // הדפסת השגיאה 
      } finally {
        setIsLoading(false); // סיום טעינה 
      }
    };

    fetchTasks(); // קריאה לפונקציה 
  }, []); // אומר ל REACT להריץ רק פעם אחת 

  // פונקציה לשינוי מצב המשימה
  const toggleCompleted = (id: number) => { 
    setTasks((prevTasks) => 
      prevTasks.map((task) => 
        task.id === id ? { ...task, completed: !task.completed } : task // משנה את מצב המשימה אם הID זהה
      )
    );
  };

  // פונקציה למחיקה
  const handleDeleteTask = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:3000/tasks/${id}`, { // שליחת בקשה לשרת
          method: "DELETE", 
      });

      if(!res.ok) throw new Error(`SERVER ERROR: ${res.status}`); // בדיקה אם השרת החזיר תשובה תקינה 
      setTasks(prev => prev.filter(task => task.id !== id)); // המשימה שנמחקה נעלמת והשאר נשמרות
    } catch (err) {
      console.error(err);
    }
  };

  // פונקציה לעריכת משימה inline
  const handleEditTask = async (id: number, newTitle: string, newDescription: string) => {
    try {
      const res = await fetch(`http://localhost:3000/tasks/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle, description: newDescription }),
      });

      if (!res.ok) throw new Error(`SERVER ERROR: ${res.status}`);
      const updatedTask = await res.json();
      setTasks(prev => prev.map(task => task.id === id ? updatedTask : task));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2 className="tasklist-title">TASK LIST</h2> 

      {/* שדה להקלדת שם המשימה, שדה תיאור וכפתור להוספה */}
      <div className="add-task-container">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="~ Entet task title"
        />
        <input
          type="text"
          value={newDescription}
          onChange={(e) => setNewDescription(e.target.value)}
          placeholder="~ Add more details"
        />
<button className="heart-submit" onClick={handleAddTask}>
</button>      </div>

      {/* רשימת המשימות */}
      {tasks.map((task) => ( 
        <TaskItem 
          key={task.id} 
          id={task.id}
          title={task.title}  
          description={task.description} 
          completed={task.completed} 
          onToggle={() => toggleCompleted(task.id)} 
          onDelete={() => handleDeleteTask(task.id)} 
          onEdit={handleEditTask} // מוסיף יכולת עריכה inline
        />
      ))}
    </div>
  );
}