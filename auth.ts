// app/lib/mock-auth.ts
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { authConfig } from "./auth.config";

export const { auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: "Mock Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "you@example.com" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials): Promise<User | null> {
        if (!credentials?.email || !credentials?.password) return null;

        // Tidak memeriksa DB, langsung return user object
        const email = credentials.email as string;
        return {
          id: "1",
          email: email,
          name: email.split("@")[0], // ambil username dari email
        };
      },
    }),
  ],
  pages: {
    signIn: "/login", // sesuaikan path login
  },
});
