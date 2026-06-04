import type { CookieOptions } from "express";

export const JWTokenCookieOptionsDev: CookieOptions = {
    maxAge: 2700000,
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
}

export const JWTokenCookieOptionsProduction: CookieOptions = {
    maxAge: 2700000,
    httpOnly: true,
    secure: true,
    sameSite: "none",
}

export const getJWTokenOptions = (): CookieOptions => {
    const env = process.env["ENVIRONMENT"] || "production";

    return env !== "dev" ?
        JWTokenCookieOptionsProduction :
        JWTokenCookieOptionsDev;
}
