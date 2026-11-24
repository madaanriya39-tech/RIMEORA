import { useState } from "react";
import rimeoraLogo from "@/imports/Black_White_Minimalist_Initials_Monogram_Jewelry_Logo.png";
import { apiUrl } from "@/lib/api";

type Page = string;
type AuthMode = "login" | "register";

interface AuthProps {
  navigate: (page: Page) => void;
  variant: AuthMode | "forgot-password";
}

async function getCsrfHeaders(): Promise<Record<string, string>> {
  const response = await fetch(apiUrl("/api/accounts/csrf/"), {
    credentials: "include",
  });
  const result = await readJsonResponse(response);
  if (!response.ok) {
    throw new Error(
      typeof result.error === "string"
        ? result.error
        : "Could not start a secure sign-in. Refresh and try again.",
    );
  }
  const csrfToken = result.csrfToken;
  if (typeof csrfToken !== "string" || !csrfToken) {
    throw new Error("Secure sign-in is unavailable. Refresh and try again.");
  }
  return { "X-CSRFToken": csrfToken };
}

async function readJsonResponse(
  response: Response,
): Promise<Record<string, unknown>> {
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    const apiOrigin = new URL(response.url).origin;
    if (response.status === 404) {
      throw new Error(
        `The Django API endpoint was not found (HTTP 404) at ${apiOrigin}. Deploy the backend with the accounts API routes and make sure VITE_API_URL points to that API service.`,
      );
    }
    if (response.status === 403) {
      throw new Error(
        `The Django API rejected CSRF validation (HTTP 403) at ${apiOrigin}. Keep the frontend and API on matching local hostnames (both localhost or both 127.0.0.1), enable cookies, and check that CSRF_TRUSTED_ORIGINS includes the frontend origin.`,
      );
    }
    throw new Error(
      `The API returned a non-JSON response (HTTP ${response.status}) at ${apiOrigin}. Check that VITE_API_URL points to the Django API service.`,
    );
  }

  try {
    return (await response.json()) as Record<string, unknown>;
  } catch {
    throw new Error("The server returned invalid JSON. Please try again.");
  }
}

export default function Auth({ navigate, variant }: AuthProps) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const mode: AuthMode = variant === "register" ? "register" : "login";

  const sendOtp = async () => {
    setError("");
    setNotice("");

    if (!/^\d{10}$/.test(form.phone.trim())) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    if (mode === "register") {
      if (!form.name.trim()) {
        setError("Please enter your full name.");
        return;
      }
      if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
        setError("Please enter a valid email address.");
        return;
      }
    }
    setLoading(true);
    try {
      const csrfHeaders = await getCsrfHeaders();
      const response = await fetch(apiUrl("/api/accounts/send-otp/"), {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json", ...csrfHeaders },
        body: JSON.stringify({
          phone: form.phone.trim(),
        }),
      });
      const result = await readJsonResponse(response);
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Unable to send a code. Please try again.");
      }

      setOtp("");
      setOtpSent(true);
      setNotice("A 6-digit sign-in code has been sent to your phone.");
    } catch (sendError) {
      setError(
        sendError instanceof Error
          ? sendError.message
          : "Unable to send a code. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    setError("");
    setNotice("");
    if (!/^\d{6}$/.test(otp)) {
      setError("Please enter the 6-digit code.");
      return;
    }

    setLoading(true);
    try {
      const csrfHeaders = await getCsrfHeaders();
      const response = await fetch(apiUrl("/api/accounts/verify-otp/"), {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json", ...csrfHeaders },
        body: JSON.stringify({
          phone: form.phone.trim(),
          otp,
          mode,
          name: form.name.trim(),
          email: form.email.trim(),
        }),
      });
      const result = await readJsonResponse(response);
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Unable to verify the code.");
      }

      setOtp("");
      setOtpSent(false);
      navigate("account");
    } catch (verifyError) {
      setError(
        verifyError instanceof Error
          ? verifyError.message
          : "Unable to verify the code. Request a new one and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const setField =
    (field: keyof typeof form) =>
    (event: { target: { value: string } }) => {
      setForm((current) => ({ ...current, [field]: event.target.value }));
    };

  const inputStyle = {
    borderColor: "#E9DED0",
    color: "#26221E",
    fontFamily: "var(--font-sans)",
  };
  const buttonStyle = {
    backgroundColor: "#26221E",
    color: "#F7F1E8",
    fontFamily: "var(--font-sans)",
  };

  return (
    <div
      className="min-h-[85vh] flex items-center justify-center px-4 py-12"
      style={{ backgroundColor: "#F7F1E8" }}
    >
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <button type="button" onClick={() => navigate("home")}>
            <img
              src={rimeoraLogo}
              alt="RIMEORA"
              className="mx-auto mb-4 h-16 w-auto object-contain"
            />
          </button>
          <p
            className="mb-2 text-xs tracking-[0.3em]"
            style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}
          >
            {variant === "register" ? "WELCOME TO RIMEORA" : "WELCOME BACK"}
          </p>
          <h1
            className="text-3xl"
            style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}
          >
            {variant === "register"
              ? "Create Account"
              : variant === "forgot-password"
                ? "Passwordless Sign In"
                : "Sign In"}
          </h1>
        </div>

        {variant === "forgot-password" ? (
          <div className="space-y-5 text-center">
            <p className="text-sm leading-relaxed" style={{ color: "#6B6258" }}>
              RIMEORA accounts use a one-time phone code instead of a password.
              Choose sign in to request a new code.
            </p>
            <button
              type="button"
              onClick={() => navigate("login")}
              className="w-full py-4 text-xs font-semibold tracking-[0.25em]"
              style={buttonStyle}
            >
              BACK TO SIGN IN
            </button>
          </div>
        ) : (
          <>
            {variant === "register" && (
              <>
                <label
                  className="mb-1.5 block text-[10px] tracking-[0.15em] opacity-60"
                  style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}
                >
                  FULL NAME
                </label>
                <input
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={setField("name")}
                  className="mb-4 w-full border bg-white px-4 py-3 text-sm focus:outline-none"
                  style={inputStyle}
                />
                <label
                  className="mb-1.5 block text-[10px] tracking-[0.15em] opacity-60"
                  style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}
                >
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={setField("email")}
                  className="mb-4 w-full border bg-white px-4 py-3 text-sm focus:outline-none"
                  style={inputStyle}
                />
              </>
            )}

            <label
              className="mb-1.5 block text-[10px] tracking-[0.15em] opacity-60"
              style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}
            >
              PHONE NUMBER
            </label>
            <input
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              value={form.phone}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  phone: event.target.value.replace(/\D/g, "").slice(0, 10),
                }))
              }
              maxLength={10}
              className="mb-4 w-full border bg-white px-4 py-3 text-sm focus:outline-none"
              style={inputStyle}
            />

            {otpSent && (
              <>
                <label
                  className="mb-1.5 block text-[10px] tracking-[0.15em] opacity-60"
                  style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}
                >
                  6-DIGIT CODE
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  value={otp}
                  onChange={(event) =>
                    setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  maxLength={6}
                  className="mb-4 w-full border bg-white px-4 py-3 text-sm focus:outline-none"
                  style={inputStyle}
                />
              </>
            )}

            {error && (
              <p className="mb-3 text-sm text-red-700" role="alert">
                {error}
              </p>
            )}
            {notice && (
              <p className="mb-3 text-sm text-green-800" role="status">
                {notice}
              </p>
            )}

            {!otpSent ? (
              <button
                type="button"
                onClick={sendOtp}
                disabled={loading || !/^\d{10}$/.test(form.phone.trim())}
                className="w-full py-4 text-xs font-semibold tracking-[0.25em] disabled:opacity-50"
                style={buttonStyle}
              >
                {loading ? "SENDING CODE..." : "SEND SIGN-IN CODE"}
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={verifyOtp}
                  disabled={loading || otp.length !== 6}
                  className="w-full py-4 text-xs font-semibold tracking-[0.25em] disabled:opacity-50"
                  style={buttonStyle}
                >
                  {loading ? "VERIFYING..." : "VERIFY CODE"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOtpSent(false);
                    setOtp("");
                    setNotice("");
                    setError("");
                  }}
                  className="mt-4 w-full text-xs underline underline-offset-2"
                  style={{ color: "#6B6258" }}
                >
                  Change number or request another code
                </button>
              </>
            )}

            <p
              className="mt-5 text-center text-xs opacity-60"
              style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}
            >
              {variant === "register" ? "Already have an account?" : "New to RIMEORA?"}{" "}
              <button
                type="button"
                onClick={() =>
                  navigate(variant === "register" ? "login" : "register")
                }
                className="font-semibold underline underline-offset-2"
                style={{ color: "#B59663" }}
              >
                {variant === "register" ? "SIGN IN" : "CREATE ACCOUNT"}
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
