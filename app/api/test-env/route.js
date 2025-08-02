export async function GET() {
  const dbUrl = process.env.DATABASE_URL;
  const clerkKey = process.env.CLERK_SECRET_KEY;

  console.log("DATABASE_URL:", dbUrl);
  console.log("CLERK_SECRET_KEY:", clerkKey);

  if (!dbUrl || !clerkKey) {
    return new Response("Some env variables are missing", { status: 500 });
  }

  return new Response("Env variables are accessible ✅", { status: 200 });
}
