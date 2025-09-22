import { useLoaderData } from "react-router-dom";
import Home from "./Home";

const Category = () => {
  const data = useLoaderData();
  console.log(data);
  return (
    <>
      <Home />
    </>
  );
};

export default Category;
