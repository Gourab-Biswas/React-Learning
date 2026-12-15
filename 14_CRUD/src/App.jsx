import React, { useEffect, useState } from "react";
import { getPost } from "./services/GetApiData";
import Card from "./components/Card";
import Forms from "./components/Forms";


const App = () => {

  const [data, setData] = useState([])
  const [editData , setEditData] = useState({})
  // const [isEmpty , setIsempty] = useState(true)

const getData = async () => {
  const res = await getPost();
  setData(res.data)
};


  useEffect(() => {
    getData();
  }, []);


  if(data.length == 0){
    return <h1>Loading...</h1>
  }





  return (
    <div className="main-container">
      <div className="heading">
        <Forms data={data} setData={setData} editData={editData} setEditData={setEditData}  />
      </div>
      <div className="hero">
        {data.map((curElem)=>{
          return <Card key={curElem.id} cardData={curElem} data={data} setData={setData} editData={editData} setEditData={setEditData}  />
        })}
      </div>
    </div>
  );
};

export default App;
