import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";
import { getAuthor, getErrorMessage, getId, getPost } from "../utils/helpers";
import PostCard from "../components/PostCard";
import CommentSection from "../components/CommentSection";
import Spinner from "../components/Spinner";

export default function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchPost() {
    try {
      const res = await api.get(`/posts/${id}`);
      setPost(getPost(res));
    } catch (err) {
      toast.error(getErrorMessage(err));
      setPost(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setLoading(true);
    fetchPost();
  }, [id]);

  if (loading) return <Spinner />;

  if (!post) {
    return (
      <div className="py-16 text-center">
        <p className="mb-4 text-slate-500">This post was not found</p>
        <Link to="/" className="btn">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/" className="mb-3 inline-block text-sm text-brand-600 hover:underline">
        ← Back to posts
      </Link>

      <PostCard post={post} detailed onChange={fetchPost} onDelete={() => navigate("/")} />
      <CommentSection postId={id} postOwnerId={getId(getAuthor(post))} />
    </div>
  );
}
