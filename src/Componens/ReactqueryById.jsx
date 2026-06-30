import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import axios from "axios";

const ReactqueryById = () => {
  const { postId } = useParams();

  const fetchPostById = (postId) => {
    console.log(axios.get(`/posts/${postId}`));
    return axios.get(`http://localhost:3001/posts/${postId}`);
  };
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["posts", postId],
    queryFn: () => fetchPostById(postId),
  });
  console.log("Results", data);
  if (isLoading) return <h2>Loading...</h2>;
  if (isError) return <h2>{error.message}</h2>;
  return (
    <>
      <div>ReactqueryById</div>
      <h2>{data.data.title}</h2>
      <p>{data.data.body}</p>
    </>
  );
};

export default ReactqueryById;
