import {NextResponse} from 'next/server'
import {reservationService} from "@/src/services/reservations.service"

export async function GET(request : Request, { params } : { params : { id : string } }) {
    try {
        const reservation = await reservationService.findById(params.id);
        return NextResponse.json(reservation);
    } catch (e) {
        return NextResponse.json({ message: (e as Error).message }, { status: 404 });
    }
}

export async function PUT(request : Request, { params } : { params : { id : string } }) {
    try {
        const data = await request.json();
        const reservation = await reservationService.update(params.id, data);
        return NextResponse.json({ message: "reservation updated successfully", reservation });
    } catch (e) {
        return NextResponse.json({ message: (e as Error).message }, { status: 404 });
    }
}

export async function DELETE(request : Request, { params } : { params : { id : string } }) {
    try {
        await reservationService.delete(params.id);
        return NextResponse.json({message: "reservation deleted successfully"});
    } catch (e) {
        return NextResponse.json({message: (e as Error).message}, {status: 404});
    }
}
