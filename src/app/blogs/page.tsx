import BlogCard from "./BlogCard";
import { blogs } from "@/content/blogs";
import React from "react";

const AllBlogs = (): JSX.Element => {
  return (
    <>
      <h1 className="mx-auto max-w-5xl px-5 pt-16 text-[44px] font-semibold leading-[1.05] tracking-[-0.03em] md:px-8 md:text-[64px]">
        Writing
      </h1>

      <div className="mx-auto mt-6 flex max-w-5xl flex-col flex-wrap px-5 md:-mx-0 md:flex-row md:px-3">
        {blogs.map((blog) => (
          <div key={blog.slug} className={"w-1/3 max-md:w-full"}>
            <BlogCard blog={blog} />
          </div>
        ))}
      </div>
    </>
  );
};

export default AllBlogs;
