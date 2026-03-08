import Readonlyeditor from "@/components/tiptap-templates/simple/read-only-text-editor";
import { Button } from "@/components/ui/button";
import { db } from "@/db/connect";
import { notFound } from "next/navigation";
import React from "react";
import Publishbutton from "./Publishbutton";
interface PageProps {
  params: {
    slug: string;
  };
  searchParams: {
    [key: string]: string | string[] | undefined;
  };
}

const page = async ({ params }: PageProps) => {
  const data = await db.post.findUnique({
    where: {
      slug: params.slug,
    },
  });

  if (!data) return notFound();

  return (
    <div className="  flex  flex-col justify-center mx-auto  max-w-3xl  ">
      <Readonlyeditor content={data.content} />

      {/*  status botton */}

      {data.status === "DRAFT" && <Publishbutton id={data.id} />}
    </div>
  );
};

export default page;
