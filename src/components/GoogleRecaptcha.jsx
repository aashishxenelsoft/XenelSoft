"use client";

import dynamic from "next/dynamic";

const ReCAPTCHA = dynamic(() => import("react-google-recaptcha"), { ssr: false });

const DEV_TEST_SITE_KEY = "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXJiZCyI";

function getSiteKey() {
  const configured = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV === "development") return DEV_TEST_SITE_KEY;
  return "";
}

export default function GoogleRecaptcha({ recaptchaRef, onChange, onExpired }) {
  const siteKey = getSiteKey();

  if (!siteKey) {
    return (
      <p className="google-recaptcha-missing" role="alert">
        reCAPTCHA is not configured. Add{" "}
        <code>NEXT_PUBLIC_RECAPTCHA_SITE_KEY</code> to your environment.
      </p>
    );
  }

  return (
    <div className="google-recaptcha-wrap">
      <ReCAPTCHA
        ref={recaptchaRef}
        sitekey={siteKey}
        onChange={onChange}
        onExpired={onExpired}
        theme="light"
        size="normal"
      />
    </div>
  );
}
