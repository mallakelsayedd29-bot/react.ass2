import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { formatDate, getAuthor, getErrorMessage, getId } from "../utils/helpers";
import Avatar from "./Avatar";
import PostForm from "./PostForm";

export default function PostCard({ post, onChange, onDelete, detailed = false }) {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);

  const id = getId(post);
  const author = getAuthor(post);
  const isOwner = !!user && getId(author) === getId(user);

  const [liked, setLiked] = useState(
    post.isLiked ?? (Array.isArray(post.likes) && post.likes.includes(getId(user)))
  );
  const [likes, setLikes] = useState(post.likesCount ?? post.likes?.length ?? 0);
  const commentsCount = post.commentsCount ?? post.comments?.length ?? 0;

  async function handleLike() {
    try {
      await api.put(`/posts/${id}/like`);
      setLiked(!liked);
      setLikes(liked ? likes - 1 : likes + 1);
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  async function handleDelete() {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    try {
      await api.delete(`/posts/${id}`);
      toast.success("Post deleted");
      onDelete(id);
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  return (
    <article className="card p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar user={author} />
          <div>
            <p className="text-sm font-semibold">{author.name || "Unknown user"}</p>
            <p className="text-xs text-slate-500">{formatDate(post.createdAt)}</p>
          </div>
        </div>

        {isOwner && !editing && (
          <div className="flex gap-3 text-sm">
            <button onClick={() => setEditing(true)} className="text-brand-600 hover:underline">
              Edit
            </button>
            <button onClick={handleDelete} className="text-red-600 hover:underline">
              Delete
            </button>
          </div>
        )}
      </div>

      {editing ? (
        <PostForm
          post={post}
          onCancel={() => setEditing(false)}
          onDone={() => {
            setEditing(false);
            onChange();
          }}
        />
      ) : (
        <>
          {post.body && <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">{post.body}</p>}
          {post.image && (
            <img src={post.image} alt="post" className="mt-3 max-h-[28rem] w-full rounded-lg object-cover" />
          )}
        </>
      )}

      <div className="mt-4 flex items-center gap-5 border-t border-slate-100 pt-3 text-sm">
        <button
          onClick={handleLike}
          className={`font-medium ${liked ? "text-brand-600" : "text-slate-500 hover:text-brand-600"}`}
        >
          {liked ? "Liked" : "Like"} ({likes})
        </button>

        {detailed ? (
          <span className="text-slate-500">{commentsCount} comments</span>
        ) : (
          <Link to={`/posts/${id}`} className="text-slate-500 hover:text-brand-600">
            Comments ({commentsCount})
          </Link>
        )}
      </div>
    </article>
  );
}
