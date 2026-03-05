
import { Suspense } from "react";
import Post from "../page";

async function getData(id) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const data = await res.json();
    return data;
}

export async function Params({ params }) {

    const resolveParams = await params;
    const id = resolveParams.id;

    const data = await getData(id);



    console.log(data);

    return (
        <div>
            <div>
                <h1>{data.title}</h1>
                <p>{data.body}</p>
            </div>
            <div>
                <hr />
                <Suspense fallback={<span>Loading...</span>}>
                    <Post />
                </Suspense>
            </div>
        </div>

    );
}

export default Params;


