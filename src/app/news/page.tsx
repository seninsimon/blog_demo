// app/news/page.tsx
export default async function NewsPage() {
  const res = await fetch("https://newsapi.org/v2/top-headlines?country=us&apiKey=b210efea7a8243588f80fe64cbc0173d", {
    next: { revalidate: 60 },
  });
  const data = await res.json();

  const timestamp = new Date().toLocaleString();

  return (
    <div>
      <h1>📰 Latest News</h1>
      <p>Last generated: {timestamp}</p>
      <ul>
        {data.articles.map((a: any, i: number) => (
          <li key={i}>{a.title}</li>
        ))}
      </ul>
    </div>
  );
}
