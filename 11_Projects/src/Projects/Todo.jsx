import React, { useEffect, useState } from "react";

const Todo = () => {
  const [inputText, setInputText] = useState("");
  const [task, setTask] = useState([]);
  const [dateTime, setDateTime] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputText) return;
    if (task.includes(inputText)) {
      setInputText("");
      return;
    }
    setTask((prev) => [...prev, inputText]);
    setInputText("");
  };

  useEffect(() => {
    const id=setInterval(() => {
      const now = new Date();
      const dateString = now.toLocaleDateString();
      const timeString = now.toLocaleTimeString();
      setDateTime(`${dateString} -- ${timeString}`);
    }, 1000);

    return () => {
      clearInterval(id)
    }
  }, []);

  return (
    <div className="todo">
      <h1>TODO APP</h1>
      <div className="timedate">
        <p>{dateTime}</p>
      </div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className=""
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button>Submit</button>
      </form>

      <div className="items">
        <ul>
          {task.map((currElem, idx) => {
            return (
              <li key={idx} className="list">
                <span>{currElem}</span>
                <div className="btns">
                  <button>Mark</button>
                  <button>Delete</button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default Todo;
