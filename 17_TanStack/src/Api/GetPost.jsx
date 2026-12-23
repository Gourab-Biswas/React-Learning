import axios from 'axios'

const api = axios.create({
    baseURL:"https://jsonplaceholder.typicode.com/"
})


export const fetchData = async(startWith)=>{
    const res =await api.get(`posts?_start=${startWith}&_limit=3`)
    return res.data
    
}


export const deletePost = (id) =>{
    return api.delete(`posts/${id}`)
}


export const updatePost = (id) =>{
    return api.patch(`posts/${id}`,{title:"I am updated"})
}



//! infinite scroll 

export const infiniteData = async ({pageParam = 1})=>{
    // const res = await axios.get(`https://api.github.com/users?per_page=10&page=${pageParam}`)
    return res.data
}