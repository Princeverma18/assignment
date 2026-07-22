const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// In-memory mock store. Resets on every deploy/restart — swap for a real
// database (Postgres, MongoDB, etc.) before shipping this to production.
const leads = [];

function str(value) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const name = str(body.name);
  const email = str(body.email);
  const company = str(body.company);
  const phone = str(body.phone);
  const domain = str(body.domain);
  const candidates = str(body.candidates);
  const deliveryMode = str(body.deliveryMode);
  const location = str(body.location);
  const message = str(body.message);

  if (!name || !email || !company) {
    return Response.json(
      { error: "Name, email, and company are required." },
      { status: 400 }
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const lead = {
    id: leads.length + 1,
    name,
    email,
    company,
    phone,
    domain,
    candidates,
    deliveryMode,
    location,
    message,
    createdAt: new Date().toISOString(),
  };

  leads.push(lead);

  return Response.json(
    { message: "Thanks! Our team will reach out shortly.", lead },
    { status: 201 }
  );
}
