import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";
import React, { useState } from "react";

const InfiniteQueries = () => {
  const fetchUsers = ({ pageParam = 1 }) => {
    return axios.get(`http://localhost:3001/users?_limit=5&_page=${pageParam}`);
  };

  const { data, isLoading, isError, fetchNextPage, hasNextPage } =
    useInfiniteQuery({
      queryKey: ["user"],
      queryFn: fetchUsers,
      //   queryFn: () => fetchUsers(),
      initialPageParam: 1,
      getNextPageParam: (lastPage, allPages) => {
        if (allPages.length < 5) {
          return allPages.length + 1;
        } else {
          return undefined;
        }
      },
    });
  if (isLoading) return <h2>Loading...</h2>;
  if (isError) return <h2>Error...</h2>;
  console.log("InfiniteQueries", data);
  return (
    <>
      <div>InfiniteQueries</div>
      <div>
        {" "}
        {data?.pages?.map((page, i) => (
          <div key={i}>
            {page?.data?.map((user) => (
              <p key={user.id}>{user.name}</p>
            ))}
          </div>
        ))}
      </div>
      <button onClick={() => fetchNextPage()} disabled={!hasNextPage}>
        Load More
      </button>
    </>
  );
};

export default InfiniteQueries;
