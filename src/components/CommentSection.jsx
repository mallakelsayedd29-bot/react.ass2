import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { formatDate, getAuthor, getErrorMessage, getId, getList } from "../utils/helpers";
import Avatar from "./Avatar";
import Spinner from "./Spinner";

const LIMIT = 10;

export default function CommentSection({ postId, postOwnerId }) {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState("");
  const [sending, setSending] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  async function fetchComments(pageNumber = 1) {
    try {
      const res = await api.get(`/posts/${postId}/comments?page=${pageNumber}&limit=${LIMIT}`);
      const list = getList(res);
      setComments((old) => (pageNumber === 1 ? list : [...old, ...list]));
      setHasMore(list.length === LIMIT);
      setPage(pageNumber);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchComments(1);
  }, [postId]);

  async function handleAdd(e) {
    e.preventDefault();
    if (!content.trim()) return;

    const formData = new FormData();
    formData.append("content", content);

    setSending(true);
    try {
      await api.post(`/posts/${postId}/comments`, formData);
      setContent("");
      toast.success("Comment added");
      fetchComments(1);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSending(false);
    }
  }

  function startEdit(comment) {
    setEditingId(getId(comment));
    setEditText(comment.content || "");
  }

  async function handleUpdate(commentId) {
    if (!editText.trim()) {
      toast.error("Comment can't be empty");
      return;
    }

    const formData = new FormData();
    formData.append("content", editText);

    try {
      await api.put(`/posts/${postId}/comments/${commentId}`, formData);
      toast.success("Comment updated");
      setEditingId(null);
      fetchComments(1);
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  async function handleDelete(commentId) {
    if (!window.confirm("Delete this comment?")) return;
    try {
      await api.delete(`/posts/${postId}/comments/${commentId}`);
      toast.success("Comment deleted");
      setComments((old) => old.filter((c) => getId(c) !== commentId));
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  return (
    <section className="card mt-4 p-4">
      <h2 className="mb-4 font-semibold">Comments</h2>

      <form onSubmit={handleAdd} className="mb-5 flex gap-2">
        <input
          className="input"
          placeholder="Write a comment..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button className="btn" disabled={sending}>
          Send
        </button>
      </form>

      {loading ? (
        <Spinner />
      ) : comments.length === 0 ? (
        <p className="py-4 text-center text-sm text-slate-500">No comments yet, be the first one</p>
      ) : (
        <ul className="space-y-4">
          {comments.map((comment) => {
            const commentId = getId(comment);
            const author = getAuthor(comment);
            const isMine = getId(author) === getId(user);
            // the post owner can delete any comment on his post
            const canDelete = isMine || getId(user) === postOwnerId;

            return (
              <li key={commentId} className="flex gap-3">
                <Avatar user={author} size={36} />
                <div className="flex-1">
                  <div className="rounded-xl bg-slate-100 px-3 py-2">
                    <p className="text-sm font-semibold">{author.name || "Unknown user"}</p>

                    {editingId === commentId ? (
                      <div className="mt-1 flex gap-2">
                        <input className="input" value={editText} onChange={(e) => setEditText(e.target.value)} />
                        <button className="btn" onClick={() => handleUpdate(commentId)}>
                          Save
                        </button>
                        <button className="btn-light" onClick={() => setEditingId(null)}>
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <>
                        <p className="whitespace-pre-wrap break-words text-sm">{comment.content}</p>
                        {comment.image && (
                          <img src={comment.image} alt="comment" className="mt-2 max-h-48 rounded-lg" />
                        )}
                      </>
                    )}
                  </div>

                  <div className="mt-1 flex gap-3 px-2 text-xs text-slate-500">
                    <span>{formatDate(comment.createdAt)}</span>
                    {isMine && editingId !== commentId && (
                      <button onClick={() => startEdit(comment)} className="hover:text-brand-600">
                        Edit
                      </button>
                    )}
                    {canDelete && (
                      <button onClick={() => handleDelete(commentId)} className="hover:text-red-600">
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {hasMore && (
        <button className="btn-light mx-auto mt-5 block" onClick={() => fetchComments(page + 1)}>
          Load more comments
        </button>
      )}
    </section>
  );
}
