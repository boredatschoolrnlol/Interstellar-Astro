import type { Config } from "@/types/config";

function loadUsersFromEnv(): Record<string, string> {
  const raw = process.env.AUTH_USERS; // e.g. "user1:pass1,user2:pass2"
  if (!raw) return {};
  const users: Record<string, string> = {};
  for (const pair of raw.split(",")) {
    const [user, ...rest] = pair.split(":");
    if (user && rest.length > 0) {
      users[user.trim()] = rest.join(":").trim();
    }
  }
  return users;
}

const config: Config = {
  // Server Configuration
  server: {
    // The port on which Interstellar runs (Default: 8080)
    port: Number(process.env.PORT) || 8080,
  },

  // Authentication Configuration (Optional)
  auth: {
    // Enable password protection for your instance.
    // Set challenge to true to require users to log in.
    // Override via AUTH_CHALLENGE=true environment variable.
    challenge: process.env.AUTH_CHALLENGE === "true",

    // Users are loaded from the AUTH_USERS environment variable.
    // Format: "username:password,username2:password2"
    // IMPORTANT: Never commit real credentials to source control.
    users: loadUsersFromEnv(),
  },
};

export default config;
