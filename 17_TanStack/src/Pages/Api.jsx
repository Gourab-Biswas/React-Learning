import React from 'react'
import { useQuery } from '@tanstack/react-query'
const Api = () => {
      const fetchData = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts/2");
    const datas = await res.json();
    return datas;
  };

  const { data } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchData,
    // gcTime:100,
    // staleTime:5000,
    // refetchInterval:1000,
    // refetchIntervalInBackground:true
  });

  data && console.log(data);
  return (
    <div>
      <h1>Api Page</h1>
    </div>
  )
}

export default Api