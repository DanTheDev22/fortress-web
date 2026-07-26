import { NextResponse } from "next/server";
import {suiteService} from "@/src/services/suite.service"

export async function GET(request : Request, { params } : { params : { id : string } }) {
    try {
        const suite = await suiteService.findById(params.id);
        return NextResponse.json(suite);
    } catch (e) {
        return NextResponse.json({ message: (e as Error).message }, { status: 404 });
    }
}

export async function PUT(request : Request, { params } : { params : { id : string } }) {
    try {
        const data = await request.json();
        const suite = await suiteService.update(params.id, data);
        return NextResponse.json({ message: "Suite updated successfully", suite });
    } catch (e) {
        return NextResponse.json({ message: (e as Error).message }, { status: 404 });
    }
}

export async function DELETE(request : Request, { params } : { params : { id : string } }) {
    try {
        await suiteService.delete(params.id);
        return NextResponse.json({ message: "Suite deleted successfully" });
    } catch (e) {
        return NextResponse.json({ message: (e as Error).message }, { status: 404 });
    }
}