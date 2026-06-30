import React from "react";
import { useQueries } from "@tanstack/react-query";
import axios from "axios";

const fetchPosts = (postId) => {
  return axios.get(`http://localhost:3001/posts/${postId}`);
};
const ViewQueries = ({ postId }) => {
  const queries = useQueries({
    queries: postId.map((post) => ({
      queryKey: ["post", post],
      queryFn: () => fetchPosts(post),
    })),
  });
  console.log("queries", queries);
  return (
    <>
      {queries.map((query) => (
        <div key={query.data?.data.id}>
          {query.isLoading ? (
            <p>Loading...</p>
          ) : (
            <p>{query.data?.data.title}</p>
          )}
        </div>
      ))}
    </>
  );
};
const Multiplequeries = () => {
  const postId = [2, 5, 6];
  return <ViewQueries postId={postId} />;
};

export default Multiplequeries;
