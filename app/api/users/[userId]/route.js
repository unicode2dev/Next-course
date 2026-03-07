
import { NextResponse } from "next/server";

export async function GET(request, { params }) {

    const {searchParams} = new URL(request.url)
    console.log(searchParams)
    console.log(searchParams.get("nombre"))
    console.log(searchParams.get("apellido"))

    const idParams = await params
    const id = idParams.userId

    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    const data = await res.json();
    
    return NextResponse.json(data)


} 
