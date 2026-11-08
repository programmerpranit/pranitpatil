import Image from "next/image";
import React from "react";

export default function TalkCard(): JSX.Element {
  return (
    <>
      <div className="mx-auto my-10 flex max-w-5xl flex-col gap-8 px-5 md:flex-row md:px-8">
        <div className="md:w-2/5">
          <Image
            src={"/talks/webdev101.jpg"}
            height={200}
            width={600}
            alt="Web Development 101 workshop at A. C. Patil College of Engineering"
            className="max-h-72 rounded-lg object-cover object-center"
          />
        </div>
        <div className="md:w-3/5">
          <h2 className="mb-4 leading-normal">Web Development 101</h2>
          <div className="flex flex-col pb-4 md:flex-row md:gap-5">
            <p className="cursor-pointer hover:text-primary ">12-10-2022 </p>
            <p className="cursor-pointer hover:text-primary ">
              A. C. Patil College of Engineering
            </p>
          </div>
          <p>
            I organized and presented an engaging web development workshop at
            ACPCE, where participants explored the art of building functional
            websites. We covered important topics like HTML, CSS and JavaScript
            equipping attendees with valuable skills to excel in this field. The
            session mixed live demonstrations, hands-on exercises, and
            discussion.
          </p>
        </div>
      </div>
    </>
  );
}
