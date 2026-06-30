import React from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { data } from "react-router-dom";
const LoadMore = () => {
  const fetchPosts = () => {
    console.log(axios.get(`http://localhost:3001/posts`));
    return axios.get(`http://localhost:3001/posts`);
  };

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["posts"],
    queryFn: () => fetchPosts(),
    // staleTime: 500,
    // refetchInterval:1000
    // refetchIntervalInBackground: true,
    enabled: false,
  });
  if (isLoading) {
    return <p>Loading ...</p>;
  }

  if (isError) {
    return <p>{error.message}</p>;
  }
  return (
    <div className="p-6">
      <div>Content Display</div>
      <div>
        {data?.data?.map((item) => (
          <div key={item.id}>{item.body}</div>
        ))}
      </div>
      <button onClick={refetch}>Load More</button>
    </div>
  );
};

export default LoadMore;
