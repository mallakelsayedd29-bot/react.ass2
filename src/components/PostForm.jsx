import { useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";
import { getErrorMessage, getId } from "../utils/helpers";

// used for creating a new post and for editing an old one
export default function PostForm({ post, onDone, onCancel }) {
  const isEdit = !!post;
  const [body, setBody] = useState(post?.body || "");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(post?.image || "");
  const [loading, setLoading] = useState(false);

  function handleImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  }

  function removeImage() {
    setImage(null);
    setPreview("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!body.trim() && !image && !preview) {
      toast.error("Write something or add an image");
      return;
    }

    const formData = new FormData();
    formData.append("body", body);
    if (image) formData.append("image", image);

    setLoading(true);
    try {
      if (isEdit) {
        await api.put(`/posts/${getId(post)}`, formData);
        toast.success("Post updated");
      } else {
        await api.post("/posts", formData);
        toast.success("Post created");
        setBody("");
        removeImage();
      }
      onDone();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className={isEdit ? "" : "card p-4"}>
      <textarea
        className="input resize-none"
        rows={3}
        placeholder="What's on your mind?"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      {preview && (
        <div className="relative mt-3">
          <img src={preview} alt="preview" className="max-h-72 w-full rounded-lg object-cover" />
          <button
            type="button"
            onClick={removeImage}
            className="absolute right-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-sm text-white"
          >
            ✕
          </button>
        </div>
      )}

      <div className="mt-3 flex items-center justify-between">
        <label className="btn-light cursor-pointer">
          Add photo
          <input type="file" accept="image/*" hidden onChange={handleImage} />
        </label>

        <div className="flex gap-2">
          {isEdit && (
            <button type="button" className="btn-light" onClick={onCancel}>
              Cancel
            </button>
          )}
          <button className="btn" disabled={loading}>
            {loading ? "Saving..." : isEdit ? "Save" : "Post"}
          </button>
        </div>
      </div>
    </form>
  );
}
