import { createBrowserClient } from "@supabase/ssr";

export function isSupabaseConfigured() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return !!(url && url.startsWith("http") && anonKey && anonKey.length > 20);
}

let mockClientInstance: any = null;

export function createClient() {
  if (!isSupabaseConfigured()) {
    if (!mockClientInstance) {
      mockClientInstance = {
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
          },
          async signUp(args: any) {
            return { data: { user: { id: "mock-user-id", email: args.email } }, error: null };
          },
          async signInWithPassword(args: any) {
            return { data: { user: { id: "mock-user-id", email: args.email } }, error: null };
          },
          async signOut() {
            return { error: null };
          },
          onAuthStateChange(callback: any) {
            const mockSession = {
              user: {
                id: "mock-user-id",
                email: "visitor@smalltalkbank.com",
              }
            };
            setTimeout(() => callback("SIGNED_IN", mockSession), 0);
            return {
              data: {
                subscription: {
                  unsubscribe() {}
                }
              }
            };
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
            },
            async upsert(data: any) {
              console.log(`[Mock DB] Upsert to ${table}:`, data);
              return { data, error: null };
            },
            async insert(data: any) {
              console.log(`[Mock DB] Insert to ${table}:`, data);
              return { data, error: null };
            }
          };
        }
      };
    }
    return mockClientInstance;
  }

  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
