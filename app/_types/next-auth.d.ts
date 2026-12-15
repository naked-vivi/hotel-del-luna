import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface User {
    supabase?: SupabaseTokens;
  }

  interface Session {
    supabaseAccessToken?: string;
    error?: "RefreshTokenError";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    supabaseAccessToken?: string;
    supabaseRefreshToken?: string;
    supabaseExpiresAt?: number;
    error?: "RefreshTokenError";
  }
}
