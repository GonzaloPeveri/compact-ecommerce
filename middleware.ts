import { NextResponse, NextRequest } from "next/server";
import { verifyToken } from "./lib/auth";

export async function middleware(req: NextRequest) {
    /*
    const token = req.cookies.get("token")?.value;

    if (req.nextUrl.pathname.startsWith("/admin")) {
        const valid = token ? await verifyToken(token) : null;

        if (!valid) {
            return NextResponse.redirect(new URL("/login", req.url));
        }
    }

    return NextResponse.next();*/
}
