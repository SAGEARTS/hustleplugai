import { NextResponse } from "next/server";

export const config = {
  matcher: "/integrations/:path*",
};

export function middleware(request) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-createxyz-project-id", "ed830d3c-b517-430a-b4c7-28a7fa2ca5c4");
  requestHeaders.set("x-createxyz-project-group-id", "1daa7fdd-204c-4171-8a85-01ecc290a5af");


  request.nextUrl.href = `https://www.create.xyz/${request.nextUrl.pathname}`;

  return NextResponse.rewrite(request.nextUrl, {
    request: {
      headers: requestHeaders,
    },
  });
}