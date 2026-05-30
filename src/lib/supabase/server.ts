import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export function isSupabaseConfigured() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return !!(url && url.startsWith("http") && anonKey && anonKey.length > 20);
}

export async function createClient() {
  if (!isSupabaseConfigured()) {
    return {
      auth: {
        async getUser() {
          const mockUser = {
            id: "mock-user-id",
            email: "visitor@smalltalkbank.com",
            user_metadata: {},
            app_metadata: {},
            aud: "authenticated",
            created_at: new Date().toISOString(),
          };
          return { data: { user: mockUser }, error: null };
        }
      },
      from(table: string) {
        return {
          select(query?: string) {
            return {
              order(field: string, options?: any) {
                return {
                  data: [],
                  error: null
                };
              },
              data: [],
              error: null
            };
          }
        };
      }
    } as any;
  }

  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // 在 Server Component 中调用 setAll 会报错，可以安全忽略
            // 因为 proxy.ts 会负责刷新 session
          }
        },
      },
    }
  );
}
