import { keepPreviousData, useQuery } from "@tanstack/react-query";
import axios from "axios";
import React, { useState } from "react";
axios;
const PaginatedQueries = () => {
  const [page, setPage] = useState(1);
  const fetchUsers = (pageNum) => {
    console.log(pageNum);
    return axios.get(`http://localhost:3001/users?_limit=3&_page=${pageNum}`);
  };

  const { data, isLoading, isError } = useQuery({
    queryKey: ["user", page],
    queryFn: () => fetchUsers(page),
    placeholderData: keepPreviousData,
  });
  console.log("paginated", data);
  return (
    <>
      <div>PaginatedQueries</div>
      <div>
        {" "}
        {data?.data.map((ele) => (
          <div key={ele.id}>
            <div>{ele.name}</div>
            {/* <div>{ele.email}</div> */}
          </div>
        ))}
        <button
          className="bg-blue-500 px-5 py-2 text-white mr-4 disabled:bg-gray-400 disabled:cursor-not-allowed mt-10"
          onClick={() => setPage((prev) => prev - 1)}
          disabled={page === 1}
        >
          Prev
        </button>
        <button>
          {Array.from({ length: 5 }, (_, index) => index + 1).map((i) => (
            <button
              className="bg-blue-500 p-2 px-4 m-1 text-white "
              onClick={() => setPage(i)}
            >
              {i}
            </button>
          ))}
        </button>
        <button
          className="bg-blue-500 px-5 py-2 text-white mr-4 disabled:bg-gray-400 disabled:cursor-not-allowed ml-4 "
          onClick={() => setPage((prev) => prev + 1)}
          disabled={page === 5}
        >
          Next
        </button>
      </div>
    </>
  );
};

export default PaginatedQueries;
