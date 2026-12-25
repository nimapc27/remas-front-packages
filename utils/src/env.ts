export const isProdMode = process.env.NODE_ENV === "production";

export const isDevMode = process.env.NODE_ENV === "development";

export const isServer = typeof window === "undefined";
