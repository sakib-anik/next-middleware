import { NextResponse } from "next/server";

export function middleware(request) {
  console.log("I am here");
  return NextResponse.json({
    home: "Empire is going to fall.",
  });
}
