"use client";
import { signOut, useSession } from "next-auth/react";
import React, { useEffect } from "react";
import { Button } from "./ui/button";
import { LogOut } from "lucide-react";

const SignOutbutton = () => {
  const session = useSession();

  console.log(session);
  useEffect(() => {
    // If session finished loading and user is null → force logout
    if (!session) {
      signOut({ callbackUrl: "/login" });
    }
  }, [session]);

  return (
    <Button
      onClick={async () => await signOut({ callbackUrl: "/login" })}
      className=" mx-2 "
      size={"icon"}
      variant={"outline"}
    >
      {" "}
      <LogOut />{" "}
    </Button>
  );
};

export default SignOutbutton;
