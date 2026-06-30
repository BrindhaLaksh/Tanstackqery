import { useState } from "react";

import "./App.css";
import Home from "./Componens/Home";
import RegularFetch from "./Componens/RegularFetch";
import Reactquery from "./Componens/Reactquery";
import { BrowserRouter, NavLink, Routes, Route } from "react-router-dom";
import LoadMore from "./Componens/LoadMore";
import ReactqueryById from "./Componens/ReactqueryById";
import PaginatedQueries from "./Componens/PaginatedQueries";
import InfiniteQueries from "./Componens/InfiniteQueries";
import InfiniteScroo from "./Componens/InfiniteScroo";
import Multiplequeries from "./Componens/Multiplequeries";
import EditFunctionlaity from "./EditFunctionlaity";

function App() {
  return (
    // <EditFunctionlaity />
    <BrowserRouter>
      <nav className="w-full h-12 flex items-center  bg-gray-800 px-6 text-white">
        <div className="space-x-16">
          <NavLink to="">Home</NavLink>
          <NavLink to="/regular">Regular Fetch</NavLink>
          <NavLink to="/posts">Query</NavLink>
          <NavLink to="/loadMore">Load More by clicking</NavLink>
          <NavLink to="/pagination">Pagination</NavLink>
          <NavLink to="/infinitequeries">Infinite queries</NavLink>
          <NavLink to="/infinitescroll">Infinite Scroll</NavLink>
          <NavLink to="/multipleQueries">Multiple Queries</NavLink>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/regular" element={<RegularFetch />}></Route>
        <Route path="/posts" element={<Reactquery />}></Route>
        <Route path="/posts/:postId" element={<ReactqueryById />}></Route>
        <Route path="/infinitequeries" element={<InfiniteQueries />}></Route>
        <Route path="/infinitescroll" element={<InfiniteScroo />}></Route>
        <Route path="/multipleQueries" element={<Multiplequeries />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
