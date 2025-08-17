export default async function ISRPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5", {
    next: { revalidate: 10 }, // 👈 regenerate every 10s
  });
  const posts = await res.json();

  return (
    <div>
      <h1>ISR Example (revalidates every 10s)</h1>
      {posts.map((p:any) => (
        <p key={p.id}>{p.title}</p>
      ))}
    </div>
  );
}
