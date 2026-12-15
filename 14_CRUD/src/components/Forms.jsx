import React, { useEffect, useState } from "react";
import { editPost, postPost } from "../services/GetApiData";

const Forms = ({ data, setData, editData, setEditData }) => {
  const [addData, setAddData] = useState({
    title: "",
    body: "",
  });

  

  let isEmpty = Object.keys(editData).length === 0;

  const handleInput = (e) => {
    const { name, value } = e.target;
    setAddData((prev) => ({ ...prev, [name]: value }));
  };

  const addDataToApi = async () => {
    const res = await postPost(addData);

    if (res.status === 201) {
      setData([...data, res.data]);
      setAddData({
        title: "",
        body: "",
      });
    }
  };

  const editDataToApi = async () =>{
      const res = await editPost(editData.id,addData)
      console.log(res);


      setData((prev)=>{
        return prev.map((curElem)=>{
          return curElem.id === res.data.id ? res.data : curElem
        })
      })

      setAddData({
        title: "",
        body: "",
      });

      setEditData({})

  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if(isEmpty){
      addDataToApi();
    }else{
      editDataToApi()
    }
  };

  useEffect(() => {
    editData &&
      setAddData({
        title: editData.title || "",
        body: editData.body || "",
      });
  }, [editData]);

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        value={addData.title}
        onChange={handleInput}
        placeholder="Enter Heading"
      />
      <textarea
        name="body"
        id=""
        cols="30"
        rows="6"
        value={addData.body}
        placeholder="Enter Your Data"
        onChange={handleInput}
      ></textarea>
      <button>{isEmpty ? "Add" : "Edit"}</button>
    </form>
  );
};

export default Forms;
