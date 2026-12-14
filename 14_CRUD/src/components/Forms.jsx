import React, { useState } from "react";
import { postPost } from "../services/GetApiData";

const Forms = ({ data, setData }) => {
  const [addData, setAddData] = useState({
    title: "",
    body: "",
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setAddData((prev) => ({ ...prev, [name]: value }));
  };

  const addDataToApi = async () => {
    const res = await postPost(addData);

    if (res.status === 201) {
      setData([...data, res.data]);
     
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addDataToApi();
     setAddData({
        title: "",
        body: "",
      })
  };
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
      <button>Submit</button>
    </form>
  );
};

export default Forms;
