"use client";
import { sendNewsletter } from "./action";
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { Loader2, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import z from "zod";

const Page = () => {
  const [editor, setEditor] = useState<string>("");
  // end of use state

  const { mutate, isPending } = useMutation({
    mutationKey: ["newsletter"],
    mutationFn: async (info: {
      subject: string;
      tiptapHtml: string;
      testmail: "email" | "subscribers";
    }) => {
      return await sendNewsletter(info);
    },
    onSuccess: (data) => {
      console.log(data);
      toast.success("email was sent");
    },
    onError: (err) => {
      toast.error(" email was not sent ");
    },
  });

  // add tags
  const onChange = (value: string) => {
    setEditor(value);
  };

  // formSchema

  const formSchema = z.object({
    Title: z.string().min(4, "text should not be less than 4 characters"),
    Send: z.enum(["email", "subscribers"], {
      required_error: "Select who to send it to",
    }),
  });

  const form = useForm({
    defaultValues: {
      Title: "",
      Send: "",
    },
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: ({ value }) => {
      if (!editor) {
        toast.error("Write a blog post");
        return;
      }

      mutate({
        subject: value.Title,
        tiptapHtml: editor,
        testmail: value.Send as "email" | "subscribers",
      });
    },
  });

  return (
    <>
      <Card className="  w-full mx-auto ">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">News Letter</CardTitle>
          <CardDescription>
            Write a Newslette for all your email subscribers to see
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            id="form-news"
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
          >
            <FieldGroup>
              <form.Field name="Title">
                {(field) => (
                  <Field>
                    <FieldLabel>Title</FieldLabel>
                    <Input
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                    <FieldError errors={field.state.meta.errors} />
                  </Field>
                )}
              </form.Field>

              <form.Field name="Send">
                {(field) => (
                  <Field>
                    <Select
                      onValueChange={(e) => field.handleChange(e)}
                      value={field.state.value}
                      name={field.name}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Send To</SelectLabel>

                          <SelectItem value={"subscribers"}>
                            All Subscribers
                          </SelectItem>
                          <SelectItem value={"email"}>
                            send to Test Email
                          </SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <FieldError errors={field.state.meta.errors} />
                  </Field>
                )}
              </form.Field>
            </FieldGroup>
            <div className="grid gap-6">
              {/* select section */}

              <div className=" h-[250px] border grid gap-6">
                <SimpleEditor content={editor} onChange={onChange} />
              </div>
              <div>
                <Button type="submit" form="form-news" className=" w-full">
                  {" "}
                  {isPending ? (
                    <>
                      {" "}
                      <Loader2 className=" animate-spin" /> Sending...{" "}
                    </>
                  ) : (
                    <>
                      {" "}
                      <Send /> Send{" "}
                    </>
                  )}
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
};

export default Page;
