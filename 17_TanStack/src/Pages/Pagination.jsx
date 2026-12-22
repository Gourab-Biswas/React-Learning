import React, { useState } from "react";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deletePost, fetchData, updatePost } from "../Api/GetPost";



const Pagination = () => {

  const [pageNO, setPageNO] = useState(0)

  const { data } = useQuery({
    queryKey: ["posts",pageNO],
    queryFn:()=> fetchData(pageNO),
    placeholderData:keepPreviousData,
  });


const queryClient = useQueryClient()

const deleteMutation = useMutation({
  mutationFn:(id)=>deletePost(id),
  onSuccess:(data,id)=>{
    queryClient.setQueryData(["posts",pageNO],(curElem)=>{
      return curElem?.filter((posts)=>posts.id !== id)
    })
    console.log(data);
  }
})

const updateMutation = useMutation({
  mutationFn:(id)=>updatePost(id),
  onSuccess:(data,id)=>{
    queryClient.setQueryData(["posts",pageNO],(cacheddata)=>{
      return cacheddata?.map((curElem)=>{
        return curElem.id == id ? {...curElem,title:data.data.title} : curElem
      })
    })
    console.log(data);
    
  }
})


  // data && console.log(data);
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
                        <button onClick={()=>deleteMutation.mutate(curElem.id)}>Delete</button>
                        <button onClick={()=>updateMutation.mutate(curElem.id)}>Update</button>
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
