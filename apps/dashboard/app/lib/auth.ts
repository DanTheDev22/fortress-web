import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { RateLimiterMemory } from "rate-limiter-flexible";
import bcrypt from "bcryptjs";

const ADMIN_USERNAME = process.env.ADMIN_USERNAME;
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH;

if (!ADMIN_USERNAME || !ADMIN_PASSWORD_HASH) {
    // Fail fast at startup instead of silently rejecting every login attempt.
    throw new Error("ADMIN_USERNAME and ADMIN_PASSWORD_HASH must be set");
}

const usernameIpLimiter = new RateLimiterMemory({
    points: 5,
    duration: 60 * 10,
    blockDuration: 60 * 5,
});
const ipLimiter = new RateLimiterMemory({
    points: 20,
    duration: 60,
    blockDuration: 60,
});

function getClientIp(req: { headers?: Record<string, string | string[] | undefined> }) {
    const xForwardedFor = req.headers?.["x-forwarded-for"];
    const xRealIp = req.headers?.["x-real-ip"];
    if (typeof xForwardedFor === "string" && xForwardedFor.length > 0) {
        return xForwardedFor.split(",")[0]?.trim() || "unknown";
    }
    if (Array.isArray(xForwardedFor) && xForwardedFor[0]) {
        return xForwardedFor[0];
    }
    if (typeof xRealIp === "string" && xRealIp.length > 0) {
        return xRealIp;
    }
    if (Array.isArray(xRealIp) && xRealIp[0]) {
        return xRealIp[0];
    }
    return "unknown";
}

export const authOptions: NextAuthOptions = {
    debug: true,
    providers: [
        CredentialsProvider({
            name: "credentials",
            credentials: {
                username: { label: "Username", type: "text" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials, req) {
                const username = credentials?.username;
                const password = credentials?.password;
                if (!username || !password) {
                    return null;
                }

                const ip = getClientIp(req);
                const normalizedUsername = username.toLowerCase();
                const usernameIpKey = `${normalizedUsername}:${ip}`;

                const [usernameIpRateState, ipRateState] = await Promise.all([
                    usernameIpLimiter.get(usernameIpKey),
                    ipLimiter.get(ip),
                ]);

                // Use >= : "points: 5" means 5 attempts allowed, not 6.
                const usernameIpBlocked =
                    (usernameIpRateState?.consumedPoints ?? 0) >= usernameIpLimiter.points;
                const ipBlocked =
                    (ipRateState?.consumedPoints ?? 0) >= ipLimiter.points;

                const retrySeconds = Math.ceil(
                    Math.max(
                        usernameIpBlocked ? (usernameIpRateState?.msBeforeNext ?? 0) : 0,
                        ipBlocked ? (ipRateState?.msBeforeNext ?? 0) : 0
                    ) / 1000
                );
                if (retrySeconds > 0) {
                    throw new Error(`RATE_LIMITED:${retrySeconds}`);
                }

                const usernameValid = normalizedUsername === ADMIN_USERNAME.toLowerCase();

                let passwordValid = false;
                try {
                    passwordValid = await bcrypt.compare(password, ADMIN_PASSWORD_HASH);
                } catch {
                    // Malformed hash or comparison error -> treat as invalid, don't crash.
                    passwordValid = false;
                }

                if (usernameValid && passwordValid) {
                    await usernameIpLimiter.delete(usernameIpKey);
                    return { id: "1", name: "J Smith", email: "jsmith@example.com" };
                }

                await Promise.allSettled([
                    usernameIpLimiter.consume(usernameIpKey),
                    ipLimiter.consume(ip),
                ]);
                return null;
            },
        }),
    ],
    secret: process.env.NEXTAUTH_SECRET,
    pages: {
        signIn: "/login",
    },
    session: {
        strategy: "jwt",
        maxAge: 60 * 60 * 8,
        updateAge: 60 * 60,
    },
};