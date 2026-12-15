import React from "react";
import { deletePost } from "../services/GetApiData";

const Card = ({ cardData, data, setData, editData, setEditData }) => {
  const handleBtnDelete = async (id) => {
    try {
      const res = await deletePost(id);
      console.log(res);

      if (res.status === 200) {
        const newUpdatedData = data.filter((curElem) => {
          return curElem.id !== id;
        });
        setData(newUpdatedData);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleBtnEdit = (curElem) => {
    setEditData(curElem);
  };


  return (
    <div className="cardss">
      <p>{cardData.id}</p>
      <p>
        <span className="under">Title: </span>
        {cardData.title}
      </p>
      <p>
        <span className="under">News: </span>
        {cardData.body}
      </p>
      <div className="btns">
        <button onClick={() => handleBtnEdit(cardData)}>Edit</button>
        <button onClick={() => handleBtnDelete(cardData.id)}>Delete</button>
      </div>
    </div>
  );
};

export default Card;
