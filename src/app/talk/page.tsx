import React from "react";
import TalkCard from "./TalkCard";

const Page = (): JSX.Element => {
  return (
    <>
      <h1 className="mx-auto max-w-5xl px-5 pt-16 text-[44px] font-semibold leading-[1.05] tracking-[-0.03em] md:px-8 md:text-[64px]">
        Talks
      </h1>

      <TalkCard />
    </>
  );
};

export default Page;
