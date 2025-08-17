export default function CategoryPage({ params } : {params : any}) {
  return (
    <h1>
      Category: {params.slug.join("/")}
    </h1>
  );
}



