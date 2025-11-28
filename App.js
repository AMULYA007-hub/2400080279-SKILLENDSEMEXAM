import React, { useState } from "react";

function App() {
  const [courses, setCourses] = useState([
    "Math", "Physics", "Chemistry", "Biology", "Computer Science"
  ]);

  const dragItem = React.useRef();
  const dragOverItem = React.useRef();

  const handleSort = () => {
    const list = [...courses];
    const dragged = list.splice(dragItem.current, 1)[0];
    list.splice(dragOverItem.current, 0, dragged);
    setCourses(list);
  };

  return (
    <div style={{ width: "250px", margin: "50px auto", fontSize: "18px" }}>
      <h3>Course List</h3>

      {courses.map((course, index) => (
        <div
          key={index}
          draggable
          onDragStart={() => (dragItem.current = index)}
          onDragEnter={() => (dragOverItem.current = index)}
          onDragEnd={handleSort}
          style={{
            padding: "10px",
            margin: "5px",
            background: "#e0e0e0",
            borderRadius: "5px",
            cursor: "grab"
          }}
        >
          {course}
        </div>
      ))}
    </div>
  );
}

export default App;
