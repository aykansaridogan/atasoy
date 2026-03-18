import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DATA_PATH = path.join(process.cwd(), 'src/data/content.json');

export async function GET() {
    try {
        const fileContent = fs.readFileSync(DATA_PATH, 'utf8');
        return NextResponse.json(JSON.parse(fileContent));
    } catch (error) {
        return NextResponse.json({ error: 'Data load failed' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const newData = await req.json();
        fs.writeFileSync(DATA_PATH, JSON.stringify(newData, null, 2), 'utf8');
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Data save failed' }, { status: 500 });
    }
}
