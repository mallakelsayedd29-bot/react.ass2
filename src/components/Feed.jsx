import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";
import { getErrorMessage, getId, getList } from "../utils/helpers";
import PostCard from "./PostCard";
import Spinner from "./Spinner";

const LIMIT = 10;

// list of posts with load more button
// only = "all" for the home page, "me" for the profile page
export default function Feed({ only = "all", refreshKey = 0 }) {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  async function fetchPosts(pageNumber = 1) {
    try {
      const res = await api.get(`/posts/feed?only=${only}&page=${pageNumber}&limit=${LIMIT}`);
      const list = getList(res);

      setPosts((old) => {
        if (pageNumber === 1) return list;
        // avoid showing the same post twice
        const ids = old.map(getId);
        return [...old, ...list.filter((p) => !ids.includes(getId(p)))];
      });
      setHasMore(list.length === LIMIT);
      setPage(pageNumber);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }

  useEffect(() => {
    setLoading(true);
    fetchPosts(1);
  }, [only, refreshKey]);

  function handleLoadMore() {
    setLoadingMore(true);
    fetchPosts(page + 1);
  }

  function handleDelete(id) {
    setPosts((old) => old.filter((p) => getId(p) !== id));
  }

  if (loading) return <Spinner />;

  if (posts.length === 0) {
    return <p className="card p-8 text-center text-slate-500">No posts yet</p>;
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostCard key={getId(post)} post={post} onChange={() => fetchPosts(1)} onDelete={handleDelete} />
      ))}

      {hasMore && (
        <button className="btn-light mx-auto block" onClick={handleLoadMore} disabled={loadingMore}>
          {loadingMore ? "Loading..." : "Load more"}
        </button>
      )}
    </div>
  );
}
