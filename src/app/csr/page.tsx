"use client"

import { useEffect, useState } from "react";



export default function CSR() {


    const [posts, setPosts] = useState([])
    
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')
        .then(res => res.json())
        .then(data => setPosts(data))        
    },[])

    return (
        <div>
            <h1>CSR Example</h1>
            <ul>
                {
                  posts.slice(0,10).map((val:any)=>
                {
                    return(
                        <li key={val.id}>
                            <h2>{val.title}</h2>
                            <p>{val.body}</p>
                        </li>
                    )
                })
                }
            </ul>
        </div>
    );
}