import React, { useEffect, useState } from "react";
import axios from "axios";

const RegularFetch = () => {
  const [posts, setPosts] = useState([]);
  const fetchPosts = async () => {
    const response = await axios.get(`http://localhost:3001/posts`);
    setPosts(response.data);
  };
  useEffect(() => {
    fetchPosts();
  }, []);
  //   fetchPosts();
  return (
    <>
      <div className="p-6">
        <div className="font-bold">RegularFetch</div>
        <div>
          {posts.map((post) => (
            <ul key={post.id}>
              <li>{post.title}</li>
            </ul>
          ))}
        </div>
      </div>
    </>
  );
};

export default RegularFetch;
