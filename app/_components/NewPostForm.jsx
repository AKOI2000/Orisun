"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { createPostAction } from "../_lib/post-actions";

export default function NewPostForm() {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    startTransition(async () => {
      try {
        const result = await createPostAction(formData);
        if (!result.success) {
          toast.error(result.error);
          return;
        }
        form.reset();
        toast.success("Post created");
        router.refresh();
      } catch {
        toast.error("Something went wrong creating the post.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="new-post-form">
      <input type="text" name="title" placeholder="New post title" required />
      <button type="submit" disabled={isPending}>
        {isPending ? "Creating…" : "Create post"}
      </button>
    </form>
  );
}
