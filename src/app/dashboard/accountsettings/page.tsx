"use client";
import { Facebook, Mail, Twitter } from "@/components/svgs";
import Thumbnail from "@/components/Thumbnail";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  CheckIcon,
  CreditCardIcon,
  InfoIcon,
  MailIcon,
  SearchIcon,
  StarIcon,
  X,
} from "lucide-react";
import { useState } from "react";

export default function Page() {
  const [file, setFile] = useState<File | null>(null);

  const onFilechange = (file: File | null) => {
    setFile(file);

    console.log(file);
  };
  return (
    <div className=" max-w-sm w-full mx-auto  my-10">
      <h2 className="h2 text-center mb-5"> SOCIAL MEDIA LINKS </h2>
      <div className="grid w-full max-w-sm gap-6">
        <InputGroup>
          <InputGroupInput placeholder="Facebook url" />
          <InputGroupAddon>
            <Facebook />
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupInput type="text" placeholder="X url" />
          <InputGroupAddon>
            <Twitter />
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupInput type="text" placeholder="email url" />
          <InputGroupAddon>
            <Mail />
          </InputGroupAddon>
        </InputGroup>
        {/* <InputGroup>
          <InputGroupInput placeholder="Card number" />
          <InputGroupAddon>
            <CreditCardIcon />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <CheckIcon />
          </InputGroupAddon>
        </InputGroup> */}
        {/* <InputGroup>
          <InputGroupInput placeholder="Card number" />
          <InputGroupAddon align="inline-end">
            <StarIcon />
            <InfoIcon />
          </InputGroupAddon>
        </InputGroup> */}

        <div>
          <Thumbnail title="upload profile picture" onFile={onFilechange} />
        </div>
      </div>
      <div className=" flex my-5">
        <Button className=" mx-auto"> UPDATE PROFILE </Button>
      </div>
    </div>
  );
}
