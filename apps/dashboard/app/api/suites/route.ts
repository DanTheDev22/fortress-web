import {NextResponse} from "next/server"
import {suiteService} from "@/src/services/suite.service"

export async function GET() {
    try {
        const suites = await suiteService.findAll()
        return NextResponse.json(suites)
    } catch (e) {
        return NextResponse.json({ message: (e as Error).message }, { status: 500 });
    }
}

export async function POST(request : Request) {
    const data = await request.json()
    const suite = await suiteService.create(data)
    return NextResponse.json(suite)
}