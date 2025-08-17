import axios from "axios";



export default async function Ssr() {


    const res = await axios('https://jsonplaceholder.typicode.com/posts')
    console.log(res.data)
    

    return (
         

        


        <div>
            <ul>
                {
                    res.data.slice(0,10).map((val:any)=>
                    {
                        return(
                            <li key={val.id}>
                                <h2>{val.title}</h2>
                            </li>
                        )
                    })
                }
            </ul>
        </div>
    );
}