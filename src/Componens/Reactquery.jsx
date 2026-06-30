import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { Link } from "react-router-dom";
import { data } from "react-router-dom";

const Reactquery = () => {
  const fetchPosts = () => {
    console.log(axios.get(`http://localhost:3001/posts`));
    return axios.get(`http://localhost:3001/posts`);
  };

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["posts"],
    queryFn: () => fetchPosts(),
    staleTime: 500,
    // refetchInterval:1000
    refetchIntervalInBackground: true,
  });
  if (isLoading) {
    return <p>Loading ...</p>;
  }

  if (isError) {
    return <p>{error.message}</p>;
  }

  return (
    <div className="p-6">
      <div>Reactquery </div>
      <div>
        {data.data.map((item) => (
          <Link to={`/posts/${item.id}`} key={item.id}>
            <div>{item.title}</div>
            <div>{item.body}</div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Reactquery;
