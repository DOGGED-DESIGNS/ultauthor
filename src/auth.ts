import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import authConfig from "@/auth.config";
import { db } from "@/db/connect";
import { findRole } from "./lib/data/findrole";
import { Role } from "./generated/prisma/enums";

export const { auth, handlers, signIn, signOut } = NextAuth({
  callbacks: {
    async jwt({ token, user }) {
      // user exists only on first login
      if (!token.sub) return token;

      const adminEmails = ["uzoechijerry@gmail.com"];
      const admin = adminEmails.includes(token.email ?? "");

      if (!admin) return null;

      const newRole = adminEmails.includes(token.email ?? "")
        ? "AUTHOR"
        : "READER";

      // Only update if the role has changed
      if (token.role !== newRole) {
        await db.user.update({
          where: { email: user.email ?? "" },
          data: { role: newRole },
        });
      }
      // now get the roles
      const existingRole = await findRole(token.sub);

      if (!existingRole) {
        return null; // ⬅️ this invalidates the token/session
      }

      token.role = existingRole;
      return token;
    },

    async session({ token, session }) {
      if (!token?.sub) {
        session = null as any;
        return session; // no identity → logout
      }

      if (token.sub && session.user) {
        session.user.id = token.sub;
      }

      if (token.role && session.user) {
        session.user.role = token.role as Role;
      }

      return session;
    },
  },

  adapter: PrismaAdapter(db),
  session: {
    strategy: "jwt",
    maxAge: 60 * 60, // 1 hour session
  },

  jwt: {
    maxAge: 60 * 60 * 2, // token expires in 2 hour
  },
  ...authConfig,
});

// import NextAuth from "next-auth";
// import Google from "next-auth/providers/google";
// import { PrismaAdapter } from "@next-auth/prisma-adapter";
// import { db } from "@/db/connect";

// export const { auth } = NextAuth({
//   adapter: PrismaAdapter(db),

//   providers: [
//     Google({
//       clientId: process.env.GOOGLE_CLIENT_ID!,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
//     }),
//   ],

//   session: {
//     strategy: "jwt",
//   },
//   pages: {
//     signIn: "/login",
//     error: "/error",
//   },
//   callbacks: {
//     async jwt({ token, user }) {
//       if (user) {
//         token.id = user.id;
//         token.role = user.role ?? "READER";
//       }
//       return token;
//     },

//     async session({ session, token }) {
//       if (session.user) {
//         session.user.id = token.id;
//         session.user.role = token.role;
//       }
//       return session;
//     },

//     async signIn({ user }) {
//       if (!user.email) return false;

//       const adminEmails = ["uzoecijerry@gmail.com"];
//       const newRole = adminEmails.includes(user.email)
//         ? "SUPER_ADMIN"
//         : "READER";

//       // Only update if the role has changed
//       if (user.role !== newRole) {
//         await db.user.update({
//           where: { email: user.email },
//           data: { role: newRole },
//         });
//       }

//       return true;
//     },
//   },
// });
