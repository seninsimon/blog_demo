// app/dog/page.tsx
export const revalidate = 20; // regenerate every 20 seconds

export default async function DogPage() {
  const res = await fetch("https://dog.ceo/api/breeds/image/random", {
    next: { revalidate: 20 },
  });
  const data = await res.json();

  const timestamp = new Date().toLocaleString();

  return (
    <div>
      <h1>🐶 Random Dog</h1>
      <p>Last generated: {timestamp}</p>
      <img src={data.message} alt="dog" width={300} />
    </div>
  );
}
