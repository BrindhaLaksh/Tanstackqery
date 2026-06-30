import React, { useEffect } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";
import { useInView } from "react-intersection-observer";

const InfiniteScroo = () => {
  const fetchUsers = async ({ pageParam = 1 }) => {
    const res = await axios.get(
      `http://localhost:3001/users?_limit=5&_page=${pageParam}`,
    );
    return res.data;
  };

  const [ref, inView] = useInView();

  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["user"],
    queryFn: fetchUsers,
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.length < 5) return undefined;
      return allPages.length + 1;
    },
  });

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage]);

  if (isLoading) return <h2>Loading...</h2>;

  return (
    <>
      <div>Infinite Scroll</div>

      {data?.pages?.map((page, i) => (
        <div key={i}>
          {page?.map((user) => (
            <p key={user.id}>{user.name}</p>
          ))}
        </div>
      ))}

      <div ref={ref}>{isFetchingNextPage ? "Loading more..." : ""}</div>
    </>
  );
};

export default InfiniteScroo;
