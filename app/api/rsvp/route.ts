// import { NextResponse } from "next/server";

// export async function POST(request: Request) {
//   try {
//     const { name, phone, attendance, guests, message } = await request.json();

//     if (typeof name !== "string" || !name.trim() || name.length > 100) {
//       return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
//     }
//     if (!["yes", "no"].includes(attendance)) {
//       return NextResponse.json({ error: "Please choose an attendance response." }, { status: 400 });
//     }
//     if (phone !== undefined && (typeof phone !== "string" || phone.length > 30)) {
//       return NextResponse.json({ error: "Please check the phone number." }, { status: 400 });
//     }
//     if (message !== undefined && (typeof message !== "string" || message.length > 500)) {
//       return NextResponse.json({ error: "Your message is too long." }, { status: 400 });
//     }

//     const url = process.env.SUPABASE_URL;
//     const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
//     if (!url || !key) {
//       return NextResponse.json({ error: "RSVP is not configured yet. Please contact the hosts directly." }, { status: 503 });
//     }

//     const response = await fetch(`${url}/rest/v1/rsvps`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         "apikey": key,
//         "Authorization": `Bearer ${key}`,
//         "Prefer": "return=minimal"
//       },
//       body: JSON.stringify({
//         name: name.trim(),
//         phone: typeof phone === "string" ? phone.trim() : "",
//         attendance,
//         guests: attendance === "yes" && Number.isInteger(guests) && guests >= 1 && guests <= 10 ? guests : 0,
//         message: typeof message === "string" ? message.trim() : ""
//       })
//     });

//     if (!response.ok) {
//       return NextResponse.json({ error: "We couldn't save your response. Please try again shortly." }, { status: 502 });
//     }
//     return NextResponse.json({ ok: true });
//   } catch {
//     return NextResponse.json({ error: "Invalid request. Please try again." }, { status: 400 });
//   }
// }
