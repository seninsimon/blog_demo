export default async function SSGPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5", {
    cache: "force-cache", // 👈 default → SSG
  });
  const posts = await res.json();

  return (
    <div>
      <h1>SSG Example</h1>
      {posts.map((p:any) => (
        <p key={p.id}>{p.title}</p>
      ))}
    </div>
  );
}
