import Home from "../page/Home.jsx";
import NotFound from "../page/NotFound.jsx";
import { Routes, Route } from "react-router-dom";

const Container = () => {
  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 top-0 mx-auto mt-[64px] overflow-x-auto pt-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  );
};

export default Container;
