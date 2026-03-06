
"use client";

import { Suspense } from "react";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";


import Post from "../page";

export function ParamsPage() {

    const params = useParams();
    const router = useRouter();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchData = async () => {
            try {
                const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`);
                const result = await res.json();
                setData(result)

            } catch (error) {
                console.error("Error cargado de datos", error);
            } finally {
                setLoading(false)
            };

        }

        if (params.id) {
            fetchData();
        }

    }, [params.id])

    if (loading) return <div>Cargando...</div>;
    if (!data) return <div>No se encontraron datos.</div>;

    return (
        <div>
            <h1>{data.title}</h1>
            <p>{data.body}</p>
            <div>
                <button onClick={() => router.push("/")}>
                    Volver al inicio
                </button>
            </div>
        </div>
    );


}

export default ParamsPage;


