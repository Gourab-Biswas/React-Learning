import { useInfiniteQuery } from "@tanstack/react-query";
import React, { use, useEffect } from "react";
import { infiniteData } from "../Api/GetPost";
import { useInView } from "react-intersection-observer";

const InfiniteScroll = () => {
  const { data, hasNextPage, fetchNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ["users"],
      queryFn: infiniteData,
      getNextPageParam: (lastPage, allPage) => {
        return lastPage.length == 10 ? allPage.length + 1 : undefined;
      },
    });

  //! Infinite Scroll Process: 1 --------------------

  // const handleScroll = () =>{
  //     const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight -1
  //     if(bottom && hasNextPage){
  //         fetchNextPage()
  //     }
  // }

  // useEffect(()=>{
  //     window.addEventListener("scroll",handleScroll)
  //     return ()=> window.removeEventListener("scroll",handleScroll)
  // },[hasNextPage])

  //! Infinite Scroll Process: 2 --------------------

  const { ref, inView } = useInView({
    threshold: 0,
  });

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage, isFetchingNextPage]);

  return (
    <div className="infinite">
      <h1>Infinite Scroll</h1>
      <div className="container">
        {data?.pages?.map((page) => {
          return page.map((user) => {
            return (
              <div className="infi-card" key={user.id}>
                <hr />
                <hr />
                <p>{user.login}</p>
                <img src={user.avatar_url} alt="profile pic" />
                <hr />
                <hr />
              </div>
            );
          });
        })}
        <div ref={ref} className="bottom">
          {isFetchingNextPage && <p>Loading More...</p>}
        </div>
      </div>
    </div>
  );
};

export default InfiniteScroll;
