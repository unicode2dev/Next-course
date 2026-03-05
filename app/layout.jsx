import Link from "next/link";
import {Roboto} from "next/font/google"

export const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "700"],
})

export const metadata = {
  title: "My Next App",
  description: "This is my Next.js app",
}

export default function layout({ children }) {

  return (
    <html>
      <body>
        <h1 className={roboto.className}>My navbar</h1>
        <ul>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/tienda/categorias/electronica">Tienda</Link>
          </li>
          <li>
            <Link href="/post">Posts</Link>
          </li>


        </ul>
        {children}
      </body>

    </html>
  )
}



