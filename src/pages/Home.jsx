import { useState } from "react";
import PostForm from "../components/PostForm";
import Feed from "../components/Feed";

export default function Home() {
  // changing this number makes the feed fetch again after a new post
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="space-y-4">
      <PostForm onDone={() => setRefreshKey((k) => k + 1)} />
      <Feed only="all" refreshKey={refreshKey} />
    </div>
  );
}
