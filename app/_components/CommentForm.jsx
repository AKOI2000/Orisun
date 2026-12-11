"use client";

import { useId, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { submitCommentAction } from "@/app/_lib/likesCommentsAction";

export default function CommentForm({ postId }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [isPending, startTransition] = useTransition();
  const id = useId();

  function onSubmit(data) {
    startTransition(async () => {
      try {
        await submitCommentAction(postId, data);
        toast.success("Comment sent — it'll appear once approved.");
        reset();
      } catch {
        toast.error("Something went wrong. Try again.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="comment-form" noValidate>
      <div className="comment-form__row">
        <label htmlFor={`${id}-name`} className="comment-form__label">
          Name
        </label>
        <input
          id={`${id}-name`}
          type="text"
          autoComplete="name"
          maxLength={100}
          aria-invalid={errors.name ? "true" : "false"}
          {...register("name", { required: "Name is required" })}
        />
        {errors.name && (
          <span className="comment-form__error" role="alert">
            {errors.name.message}
          </span>
        )}
      </div>

      <div className="comment-form__row">
        <label htmlFor={`${id}-email`} className="comment-form__label">
          Email <span className="comment-form__hint">(never shown)</span>
        </label>
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          maxLength={254}
          aria-invalid={errors.email ? "true" : "false"}
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Enter a valid email",
            },
          })}
        />
        {errors.email && (
          <span className="comment-form__error" role="alert">
            {errors.email.message}
          </span>
        )}
      </div>

      <div className="comment-form__row">
        <label htmlFor={`${id}-content`} className="comment-form__label">
          Comment
        </label>
        <textarea
          id={`${id}-content`}
          rows={5}
          maxLength={5000}
          placeholder="Say something…"
          aria-invalid={errors.content ? "true" : "false"}
          {...register("content", {
            required: "Comment cannot be empty",
            minLength: { value: 2, message: "Say a little more than that" },
          })}
        />
        {errors.content && (
          <span className="comment-form__error" role="alert">
            {errors.content.message}
          </span>
        )}
      </div>

      <button type="submit" disabled={isPending}>
        {isPending ? "Sending…" : "Post comment"}
      </button>
    </form>
  );
}
