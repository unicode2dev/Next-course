
import { NextResponse } from "next/server";

export function GET() {
    return NextResponse.json({
        message: "Mensaje de prueba Get"
    })
}
export function POST() {
    return NextResponse.json({
        message: "Mensaje de prueba Post"
    })
}
export function PUT() {
    return NextResponse.json({
        message: "Mensaje de prueba Put"
    })
}
export function DELETE() {
    return NextResponse.json({
        message: "Mensaje de prueba Delete"
    })
}