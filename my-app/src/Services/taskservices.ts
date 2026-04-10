// הקובץ תשמדבר עם  השרת //*

const BASE_URL = "http://localhost:3000/tasks"; // הכתובת של השרת (כל המשימות נמצאות כאן)

// קבלת כל המשימות מהשרת
export const getTasks = async () => {
  const res = await fetch(BASE_URL); // בקשת GET לשרת
  return res.json(); // המרה מ-JSON לאובייקט JS
};

// הוספת משימה חדשה לשרת
export const addTask = async (task: {
  title: string;
  description: string;
  completed: boolean;
}) => {
  const res = await fetch(BASE_URL, {
    method: "POST", // יצירת משימה חדשה
    headers: { "Content-Type": "application/json" }, // אומר לשרת שאנחנו שולחים JSON
    body: JSON.stringify(task), // ממיר את האובייקט ל-JSON ושולח לשרת
  });

  return res.json(); // מחזיר את המשימה שנוצרה (כולל ID מהשרת)
};

// מחיקת משימה לפי ID
export const deleteTask = async (id: number) => {
  return fetch(`${BASE_URL}/${id}`, {
    method: "DELETE", // מחיקה מהשרת
  });
};

// עדכון משימה קיימת
export const updateTask = async (id: number, data: any) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT", // עדכון משאב קיים
    headers: { "Content-Type": "application/json" }, // שולחים JSON
    body: JSON.stringify(data), // הנתונים המעודכנים
  });

  return res.json(); // מחזיר את המשימה המעודכנת
};