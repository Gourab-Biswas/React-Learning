import React, { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";


const Pagination = () => {

    const [pageNO, setPageNO] = useState(0)

  const fetchData = async (startWith) => {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/posts?_start=${startWith}&_limit=3`,
    );
    const datas = await res.json();
    return datas;
  };




  const { data } = useQuery({
    queryKey: ["posts",pageNO],
    queryFn:()=> fetchData(pageNO),
    placeholderData:keepPreviousData
  });




  data && console.log(data);
  return <div className="pagination">
    <h1>Pagination</h1>

    <div className="container">
        {
            data?.map((curElem)=>{
                return(
                    <div className="card" key={curElem.id}>
                        <p>{curElem.id}</p>
                        <p>{curElem.title}</p>
                        <p>{curElem.body}</p>
                    </div>
                )
            })
        }
    </div>
    <div className="btns">
        <button disabled={pageNO===0} onClick={()=>setPageNO((prev)=>prev-3)}>Prev</button>
        <p>{(pageNO/3)+1}</p>
        <button onClick={()=>setPageNO((prev)=>prev+3)}>Next</button>
    </div>
  </div>
};

export default Pagination;
