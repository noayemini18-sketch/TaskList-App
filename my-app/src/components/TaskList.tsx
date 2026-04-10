

import { useState, useEffect } from "react"; // מייבא HOOK למימוש פעולות בREACT
import { TaskItem } from "./TaskItem"; // מייצג כל משימה בנפרד

import type { Task } from "../Types/task";
import {
  getTasks,
  addTask,
  deleteTask,
  updateTask,
} from "../Services/taskservices";

import { TaskHeader } from "./TaskHeader";
import { AddTaskModal } from "./AddTaskModal";
import { EditTaskModal } from "./EditTaskModal";

export function TaskList() {
  // מחזיק את המידע ומאפשר לשנות אותו בזמן אמת

  const [tasks, setTasks] = useState<Task[]>([]); // רשימת כל המשימות
  const [IsLoading, setIsLoading] = useState(false); // מצב טעינה

  const [newTask, setNewTask] = useState(""); // שדה להזנת שם המשימה
  const [newDescription, setNewDescription] = useState(""); // שדה להזנת תיאור המשימה

  const [isEditingModal, setIsEditingModal] = useState(false); // מצב פתיחת ה־Modal
  const [editTitle, setEditTitle] = useState(""); // שדה כותרת בעריכה
  const [editDescription, setEditDescription] = useState(""); // שדה תיאור בעריכה
  const [editingTaskId, setEditingTaskId] = useState<number | null>(null); // שמירת הID של המשימה שמעריכים

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(""); // לחיפוש משימה

  // טעינת משימות מהשרת
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setIsLoading(true); // תחילת טעינה

        const data = await getTasks(); // קריאה מה-service
        setTasks(data); // שומר את הנתונים בSTATE עם הנתונים שהתקבלו
      } catch (err) {
        console.error(err); // הדפסת השגיאה
      } finally {
        setIsLoading(false); // סיום טעינה
      }
    };

    fetchTasks(); // קריאה לפונקציה
  }, []); // אומר ל REACT להריץ רק פעם אחת

  // הוספת משימה
  const handleAddTask = async () => {
    if (!newTask) return; // מונע הוספה של שדה ריק

    try {
      const createdTask = await addTask({
        title: newTask,
        description: newDescription,
        completed: false,
      });

      setTasks((prev) => [createdTask, ...prev]); // מעדכנים את הSTATE
      setNewTask(""); // מרוקנים את שדה הכותרת
      setNewDescription(""); // מרוקנים את שדה התיאור
      setIsModalOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  // שינוי מצב משימה
  const toggleCompleted = (id: number) => {
    setTasks((prevTasks) =>
      prevTasks
        .map((task) =>
          task.id === id
            ? { ...task, completed: !task.completed }
            : task
        )
        .sort((a, b) => Number(a.completed) - Number(b.completed))
    );
  };

  // מחיקת משימה
  const handleDeleteTask = async (id: number) => {
    try {
      await deleteTask(id); // קריאה ל-service

      setTasks((prev) => prev.filter((task) => task.id !== id)); // מעדכן UI
    } catch (err) {
      console.error(err);
    }
  };

  // פתיחת עריכה
  const openEditModal = (task: Task) => {
    setEditTitle(task.title); // מציג את הכותרת הקיימת
    setEditDescription(task.description); // מציג את התיאור הקיים
    setEditingTaskId(task.id); // שומר את הID של המשימה
    setIsEditingModal(true); // פותח את ה־modal
  };

  const closeEditModal = () => {
    setIsEditingModal(false); // סוגר את ה־modal
    setEditingTaskId(null); // מוחק את הID של המשימה
  };

  // שמירת עריכה
  const saveEdit = async () => {
    if (editingTaskId === null) return; // אם אין ID, לא לעשות כלום

    try {
      const updatedTask = await updateTask(editingTaskId, {
        title: editTitle,
        description: editDescription,
      });

      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingTaskId ? updatedTask : task
        )
      );

      closeEditModal(); // סוגר את ה־modal אחרי שמירה
    } catch (err) {
      console.error(err);
    }
  };

  // =========================
  // UI
  // =========================
  return (
    <div className="full-page">

      {/* HEADER (הועבר לקומפוננטה) */}
      <TaskHeader
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onOpenAdd={() => setIsModalOpen(true)}
      />

      {/* ADD TASK MODAL */}
      <AddTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        newTask={newTask}
        setNewTask={setNewTask}
        newDescription={newDescription}
        setNewDescription={setNewDescription}
        onSave={handleAddTask}
      />

      {/* ===== רשימת משימות ===== */}
      {tasks
        .filter((task) =>
          task.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
        )
        .map((task) => (
          <TaskItem
            key={task.id}
            id={task.id}
            title={task.title}
            description={task.description}
            completed={task.completed}
            onToggle={() => toggleCompleted(task.id)}
            onDelete={() => handleDeleteTask(task.id)}
            onEdit={() => openEditModal(task)}
          />
        ))}

      {/* EDIT MODAL */}
      <EditTaskModal
        isOpen={isEditingModal}
        onClose={closeEditModal}
        editTitle={editTitle}
        setEditTitle={setEditTitle}
        editDescription={editDescription}
        setEditDescription={setEditDescription}
        onSave={saveEdit}
      />

    </div>
  );
}