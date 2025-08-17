


export default function Blog({ params } : {params: any}) {
    return (
        <div>
            <h1>This is blog page of blog{params.id}</h1>
        </div>
    );
}