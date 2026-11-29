import "server-only";

import NextAuth, { type DefaultSession } from "next-auth";
import "next-auth/jwt";
import Google from "next-auth/providers/google";

import { createGuest, getGuest } from "./data-service";

declare module "next-auth" {
  interface Session {
    user: {
      guestId?: number;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    guestId?: number;
  }
}

export const {
  auth,
  signIn,
  signOut,
  handlers: { GET, POST },
} = NextAuth({
  providers: [Google],

  pages: {
    signIn: "/login",
  },

  callbacks: {
    authorized({ auth }) {
      return !!auth?.user;
    },

    async signIn({ user }) {
      if (!user.email) return false;

      try {
        const guest = await getGuest(user.email);

        if (!guest) {
          await createGuest({
            email: user.email,
            fullName: user.name ?? "",
          });
        }

        return true;
      } catch (error) {
        console.error("Failed to create or find guest:", error);
        return false;
      }
    },

    async jwt({ token, user }) {
      const email = user?.email ?? token.email;

      if (token.guestId === undefined && email) {
        const guest = await getGuest(email);

        if (guest) {
          token.guestId = guest.id;
        }
      }

      return token;
    },

    session({ session, token }) {
      if (token.guestId !== undefined) {
        session.user.guestId = token.guestId;
      }

      return session;
    },
  },
});
