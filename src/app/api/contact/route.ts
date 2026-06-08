import { NextResponse } from "next/server";

const DEV_TEST_SECRET_KEY = "6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4Moihy";

function getSecretKey() {
  const configured = process.env.RECAPTCHA_SECRET_KEY?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV === "development") return DEV_TEST_SECRET_KEY;
  return "";
}

type ContactPayload = {
  recaptchaToken?: string;
  fullName?: string;
  email?: string;
  mobileCode?: string;
  mobile?: string;
  budget?: string;
  service?: string;
  countryCode?: string;
  country?: string;
};

async function verifyRecaptcha(token: string, secret: string) {
  const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      secret,
      response: token,
    }),
  });

  return response.json() as Promise<{ success: boolean; "error-codes"?: string[] }>;
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { recaptchaToken, fullName, email, mobile, service } = body;

  if (!fullName?.trim() || !email?.trim() || !mobile?.trim() || !service?.trim()) {
    return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
  }

  const isCareerApplication = service.trim().startsWith("Career Application");

  if (!isCareerApplication) {
    if (!recaptchaToken) {
      return NextResponse.json(
        { error: "Please complete the reCAPTCHA verification." },
        { status: 400 },
      );
    }

    const secretKey = getSecretKey();
    if (!secretKey) {
      return NextResponse.json(
        { error: "reCAPTCHA is not configured on the server." },
        { status: 500 },
      );
    }

    const verification = await verifyRecaptcha(recaptchaToken, secretKey);
    if (!verification.success) {
      return NextResponse.json(
        { error: "reCAPTCHA verification failed. Please try again." },
        { status: 400 },
      );
    }
  }

  // Hook up CRM / email service when backend endpoint is ready.
  return NextResponse.json({ success: true, message: "Form submitted successfully." });
}
