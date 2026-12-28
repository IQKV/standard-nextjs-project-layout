import "dotenv/config";

import { auth } from "@/lib/auth";

const email = process.env.SEED_EMAIL ?? "demo@example.com";
const password = process.env.SEED_PASSWORD ?? "password1234";

async function main() {
  try {
    await auth.api.signUpEmail({
      body: { email, password, name: "Demo User" },
    });
    console.log(`Created demo user: ${email}`);
  } catch {
    console.log(`Demo user already exists, skipping: ${email}`);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  });
