import {useState } from "react";
import DateAndTime from "../componants/Date&Time";
import "./Todo.css"

const Todo = () => {
  const [inputText, setInputText] = useState({id:"",content:"",checked:false});

  const [task, setTask] = useState(()=>{
    const rawlocaldata = localStorage.getItem('ReactTodo')
    if(!rawlocaldata){
      return []
    } 
    return JSON.parse(rawlocaldata)
  });

  const [dateTime, setDateTime] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputText.content) return;
    const isSameValue = task.find((curE)=>{
      return curE.content === inputText.content
    })
    if(isSameValue){
      setInputText({id:"",content:"",checked:false});
      return
    }
    setTask((prev) => [...prev, {id:inputText.id,content:inputText.content,checked:inputText.checked}]);
    setInputText({id:"",content:"",checked:false});
  };
  localStorage.setItem("ReactTodo",JSON.stringify(task))

  

  const handleDeleteBtn = (value)=>{
    console.log(value);
    const tempTask = task.filter((curElem)=>{
      return curElem.content !== value
    })
    setTask(tempTask)
  }

  const handleMarkBtn =(value)=>{
    const markedValue = task.map((curEle)=>{
      if(curEle.content === value){
        return {...curEle,checked:!curEle.checked}
      }else{
        return curEle
      }
    })
    setTask(markedValue)
  }

  return (
    <div className="todo">
      <h1 className="heading">TODO APP</h1>
      <div className="timedate">
        <DateAndTime dateTime={dateTime} setDateTime={setDateTime} />
      </div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="inputField"
          value={inputText.content}
          onChange={(e) => setInputText({id:e.target.value,content:e.target.value,checked:false})}
        />
        <button className="submitBtn">Submit</button>
      </form>

      <div className="items">
        <ul>
          {task.map((currElem) => {
            return (
              <li key={currElem.id} className="list">
                <span className={currElem.checked?"yesmark":"nomark"}>{currElem.content}</span>
                <div className="btns">
                  <button className="markBtn" onClick={()=>{
                    handleMarkBtn(currElem.content)
                  }}>Mark</button>
                  <button className="deleteBtn" onClick={()=>{
                    handleDeleteBtn(currElem.content)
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
