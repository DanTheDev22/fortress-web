import {NextResponse} from 'next/server'
import {reservationService} from "@/src/services/reservations.service"

export async function GET() {
    try {
        const reservations = await reservationService.findAll()
        return NextResponse.json(reservations)
    } catch (e) {
        return NextResponse.json({ message: (e as Error).message }, { status: 500 });
    }
}

export async function POST(request : Request) {
    const data = await request.json()
    const reservation = await reservationService.create(data)
    return NextResponse.json(reservation)
}