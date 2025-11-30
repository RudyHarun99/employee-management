import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const cookieStore = await cookies();       // FIX: tunggu promise
  const token = cookieStore.get("access_token")?.value;

  if (!token) redirect("/login");

  redirect("/dashboard");
}
