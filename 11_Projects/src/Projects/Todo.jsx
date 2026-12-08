import React, { useEffect, useState } from "react";
import DateAndTime from "../componants/Date&Time";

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

  const handleDeleteBtn = (value)=>{
    console.log(value);
    const tempTask = task.filter((curElem)=>{
      return curElem !== value
    })
    setTask(tempTask)
    
  }

  return (
    <div className="todo">
      <h1>TODO APP</h1>
      <div className="timedate">
        <DateAndTime dateTime={dateTime} setDateTime={setDateTime} />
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
                  <button onClick={()=>{
                    handleDeleteBtn(currElem)
                  }}>Delete</button>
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
