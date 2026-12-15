import axios from "axios"
const api = axios.create({
    baseURL:"https://jsonplaceholder.typicode.com"
})

export const getPost=()=>{
    return api.get("/posts")
}


export const deletePost = (id) =>{
    return api.delete(`/posts/${id}`)
}


export const postPost = (data) =>{
    return api.post(`/posts`,data)
}


export const editPost = (ids,post) =>{
    return api.put(`/posts/${ids}`,post)
}