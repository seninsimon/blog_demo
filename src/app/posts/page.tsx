// app/dashboard/posts/page.tsx
import { Suspense } from "react";

async function fetchPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5", {
    cache: "no-store",
  });
  return res.json();
}

async function PostsList() {
  const posts = await fetchPosts();
  return (
    <ul>
      {posts.map((p: any) => (
        <li key={p.id}>
          <strong>{p.title}</strong>
        </li>
      ))}
    </ul>
  );
}

export default function PostsPage() {
  return (
    <div>
      <h3>📰 Latest Posts</h3>
      <Suspense fallback={<p>Loading posts...</p>}>
        <PostsList />
      </Suspense>
    </div>
  );
}
