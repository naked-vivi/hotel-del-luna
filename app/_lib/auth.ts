import NextAuth, { CredentialsSignin } from "next-auth";
import type { JWT } from "next-auth/jwt";
import type { Provider } from "next-auth/providers";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { signInSchema } from "@/app/_lib/schemas";
import { createAuthClient } from "@/app/_lib/supabase";
import { TOKEN_REFRESH_MARGIN_MS } from "@/app/_lib/constants";
import { sessionUserFrom, toSupabaseTokens } from "@/app/_lib/helpers";

class InvalidCredentials extends CredentialsSignin {
  code = "invalid_credentials";
}

class EmailNotConfirmed extends CredentialsSignin {
  code = "email_not_confirmed";
}

export const isGoogleEnabled = Boolean(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET);

const providers: Provider[] = [
  Credentials({
    credentials: { email: {}, password: {} },
    async authorize(credentials) {
      const parsed = signInSchema.safeParse(credentials);
      if (!parsed.success) throw new InvalidCredentials();

      const { data, error } = await createAuthClient().auth.signInWithPassword(parsed.data);
      if (error?.code === "email_not_confirmed") throw new EmailNotConfirmed();
      if (error || !data.session) throw new InvalidCredentials();

      return { ...sessionUserFrom(data.user), supabase: toSupabaseTokens(data.session) };
    },
  }),
];

if (isGoogleEnabled) providers.push(Google);

function withSupabaseTokens(token: JWT, tokens: SupabaseTokens): JWT {
  return {
    ...token,
    supabaseAccessToken: tokens.accessToken,
    supabaseRefreshToken: tokens.refreshToken,
    supabaseExpiresAt: tokens.expiresAt,
    error: undefined,
  };
}

async function refreshSupabaseToken(token: JWT): Promise<JWT> {
  if (!token.supabaseRefreshToken) return { ...token, error: "RefreshTokenError" };

  const { data, error } = await createAuthClient().auth.refreshSession({ refresh_token: token.supabaseRefreshToken });
  if (error || !data.session) return { ...token, error: "RefreshTokenError" };

  return withSupabaseTokens(token, toSupabaseTokens(data.session));
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers,
  trustHost: true,
  session: { strategy: "jwt" },
  pages: { signIn: "/login", error: "/login" },
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider !== "google") return true;
      if (!account.id_token) return "/login?error=google_bridge";

      const { data, error } = await createAuthClient().auth.signInWithIdToken({
        provider: "google",
        token: account.id_token,
      });
      if (error || !data.session) return "/login?error=google_bridge";

      const supabaseUser = sessionUserFrom(data.user);
      user.id = supabaseUser.id;
      user.supabase = toSupabaseTokens(data.session);
      return true;
    },
    async jwt({ token, user }) {
      if (user?.supabase) return withSupabaseTokens({ ...token, sub: user.id ?? token.sub }, user.supabase);
      if (!token.supabaseExpiresAt) return token;
      if (Date.now() < token.supabaseExpiresAt * 1000 - TOKEN_REFRESH_MARGIN_MS) return token;
      return refreshSupabaseToken(token);
    },
    session({ session, token }) {
      session.user.id = token.sub ?? "";
      session.supabaseAccessToken = token.supabaseAccessToken;
      session.error = token.error;
      return session;
    },
  },
});
