// takes authorized google code
export async function authGoogle(code: string) {
  const headers = new Headers();
  headers.set("Content-Type", "application/json");
  headers.set("Accept", "application/json");

  console.log(JSON.stringify({ code }));

  const response = await fetch("/api/auth/google", {
    method: "POST",
    headers: headers,
    body: JSON.stringify({ code: code }),
  });

  if (!response.ok) throw new Error(`Failed to obtain tokens from backend.`);

  return response.json();
}
