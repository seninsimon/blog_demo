export default function CategoryPage({ params } : {params : any}) {
  return (
    <h1>
      Category: {params.product.join("/")}
    </h1>
  );
}



