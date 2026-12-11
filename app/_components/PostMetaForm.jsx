"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { updatePostAction, updateCoverImageAction } from "../_lib/post-actions";
import { uploadFile, deleteFile } from "../_lib/block-helpers";
import Image from "@/app/_components/PostImage";

export default function PostMetaForm({ post }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const [coverImage, setCoverImage] = useState({
    url: post.coverImage,
    publicId: post.coverImagePublicId,
    resourceType: post.coverImageResourceType,
  });
  const [uploadingCover, setUploadingCover] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);

    startTransition(async () => {
      try {
        const result = await updatePostAction(post.id, formData);
        if (!result.success) {
          toast.error(result.error);
          return;
        }
        toast.success("Post updated");
        router.refresh();
      } catch {
        toast.error("Something went wrong saving the post.");
      }
    });
  }

  async function handleCoverImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    const previous = coverImage;

    setUploadingCover(true);
    try {
      const uploaded = await uploadFile(file);
      await updateCoverImageAction(post.id, uploaded);
      setCoverImage(uploaded);
      toast.success("Cover image updated");

      // Clean up the old file now that the new one is safely saved.
      if (previous.publicId) {
        deleteFile(previous.publicId, previous.resourceType);
      }
    } catch {
      toast.error("Cover image upload failed. Try again.");
    } finally {
      setUploadingCover(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="post-meta-form">
      <input type="text" name="title" defaultValue={post.title} required />

      <textarea
        name="excerpt"
        rows={2}
        placeholder="Short excerpt shown on the blog listing (optional)"
        defaultValue={post.excerpt || ""}
      />

      <div className="post-meta-form__cover">
        <label>Cover image</label>
        <input type="file" accept="image/*" onChange={handleCoverImageChange} />
        {uploadingCover && <span>Uploading…</span>}
        {coverImage.url && (
          <Image
            src={coverImage.url}
            alt=""
            className="post-meta-form__cover-preview"
            height={400}
            width={400}
            sizes="(max-width: 763px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        )}
      </div>

      <label>
        <input
          type="checkbox"
          name="published"
          defaultChecked={post.published}
        />
        Published
      </label>

      <button type="submit" disabled={isPending}>
        {isPending ? "Saving…" : "Save"}
      </button>
    </form>
  );
}
