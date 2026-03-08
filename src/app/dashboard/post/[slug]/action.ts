"use server";

import { db } from "@/db/connect";
import { PostStatus } from "@/generated/prisma/enums";

export const Publish = async ({
  id,
  status,
}: {
  id: string;
  status: PostStatus;
}) => {
  try {
    const data = await db.post.update({
      where: {
        id: id,
      },
      data: {
        status: status,
      },
    });

    return { status: "success" };
  } catch (err) {
    throw new Error("ther was and erro");
  }
};
