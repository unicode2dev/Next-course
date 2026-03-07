

import Link from "next/link";

async function Fetch() {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts`)
  const data = await res.json();

  await new Promise((resolve) => setTimeout(resolve, 3000));

  return data;
}

export default async function Post() {
  const posts = await Fetch();
  
  return (

    <div>
      {
        posts.map((item) => {
          return (
            <div key={item.id}>
              <Link href={`/post/${item.id}`}>
                <h1>{item.id}. {item.title}</h1>
              </Link>
              <p>{item.body}</p>
            </div>
          )
        })
      }
    </div>
  )
}


