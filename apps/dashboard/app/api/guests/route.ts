import {NextResponse} from "next/server"
import {guestService} from "@/src/services/guest.service"

export async function GET() {
    try {
        const guests = await guestService.findAll()
        return NextResponse.json(guests)
    } catch (e) {
        return NextResponse.json({ message: (e as Error).message }, { status: 500 });
    }
}

export async function POST(request : Request) {
    const data = await request.json()
    const guest = await guestService.create(data)
    return NextResponse.json(guest)
}