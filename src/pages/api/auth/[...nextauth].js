import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions = {
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID || "MOCK_ID",
      clientSecret: process.env.GITHUB_SECRET || "MOCK_SECRET",
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_ID || "MOCK_ID",
      clientSecret: process.env.GOOGLE_SECRET || "MOCK_SECRET",
    }),
    CredentialsProvider({
      name: "Custom Login",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (credentials.username === "admin" && credentials.password === "admin") {
          return { id: "1", name: "Wessam Allam", email: "wessam@example.com" };
        }
        return null;
      }
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET || "SUPER_SECRET_KEY",
};

export default NextAuth(authOptions);