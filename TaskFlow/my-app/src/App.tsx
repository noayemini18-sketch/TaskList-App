// src/App.tsx
import React from "react"; // ייבוא הספרייה 
import { TaskList } from "./components/TaskList"; // ייבוא הרכיב 
import "./App.css"; // מייבא את העיצוב

function App() {
  return (
    <div>
      <TaskList />
    </div>
  );
}

export default App;
