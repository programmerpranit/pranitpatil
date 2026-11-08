import { type Blog } from "@/content/blogs";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const BlogCard = ({ blog }: { blog: Blog }): JSX.Element => {
  return (
    <>
      <div className="group my-5 overflow-hidden rounded-lg border border-line bg-paper transition-colors duration-200 hover:border-ink md:m-5">
        <Image
          className="h-48 w-full object-cover"
          src={blog?.image}
          width={500}
          height={400}
          alt={blog?.title}
        />
        <div className="p-4">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">
            {blog?.category}
          </p>
          <Link href={`/blogs/${blog?.slug}`}>
            <h3 className="my-2 leading-snug text-ink">{blog?.title}</h3>
          </Link>
          <div className="flex justify-between">
            <Link href={`/blogs/${blog?.slug}`}>
              <p className="mt-2 font-semibold text-primary">Read More</p>
            </Link>
            {/* <p className=" mt-2">3 min read</p> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogCard;
