import { NextResponse } from "next/server";

/**
 * GET /.well-known/change-password — konvensi yang dibaca password manager
 * (Chrome/Safari) agar tombol "ubah kata sandi" mendarat di halaman yang tepat.
 * Area internal Gunara memakai kunci akses, bukan kata sandi — arahkan ke gerbang.
 */
export function GET(req: Request) {
  const url = new URL("/internal/login", req.url);
  return NextResponse.redirect(url, { status: 302 });
}
