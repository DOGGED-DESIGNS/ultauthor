"use client";
import { Button } from "@/components/ui/button";
import React from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { PostStatus } from "@/generated/prisma/enums";
import { Publish } from "./action";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const Publishbutton = ({ id }: { id: string }) => {
  const route = useRouter();

  const { mutate, isPending } = useMutation({
    mutationKey: ["pubish"],
    mutationFn: async (data: { id: string; status: PostStatus }) => {
      await Publish(data);
    },

    onError: () => {
      toast.error("there was and error");
    },

    onSuccess: () => {
      toast.success("POST PUBLISHED");
      route.replace("/dashboard/home");
      route.refresh();
    },
  });
  return (
    <div className="mx-auto max-w-screen-md mt-2 mb-10">
      {" "}
      <Button
        onClick={() => {
          mutate({ id: id, status: "PUBLISHED" });
        }}
        size={"lg"}
      >
        {isPending ? (
          <>
            {" "}
            <Loader2 className="animate-spin" /> PUBLISHING...{" "}
          </>
        ) : (
          <>PUBLISH</>
        )}
      </Button>{" "}
    </div>
  );
};

export default Publishbutton;
