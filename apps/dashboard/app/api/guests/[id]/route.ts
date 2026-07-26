import {NextResponse} from "next/server"
import {guestService} from "@/src/services/guest.service"

export async function GET (request : Request, { params } : { params : { id : string }}) {
    try {
        const guest = await guestService.findById(params.id)
        return NextResponse.json(guest)
    } catch (e) {
        return NextResponse.json({ message: (e as Error).message }, { status: 404 });
    }
}

export async function PUT (request : Request, { params } : { params : { id : string }}) {
    try {
        const data = await request.json()
        const guest = await guestService.update(params.id, data)
        return NextResponse.json({ message: "Guest updated successfully", guest })
    } catch (e) {
        return NextResponse.json({ message: (e as Error).message }, { status: 404 });
    }
}

export async function DELETE (request : Request, { params } : { params : { id : string }}) {
    try {
        await guestService.delete(params.id)
        return NextResponse.json({ message: "Guest deleted successfully" })
    } catch (e) {
        return NextResponse.json({ message: (e as Error).message }, { status: 404 });
    }
}