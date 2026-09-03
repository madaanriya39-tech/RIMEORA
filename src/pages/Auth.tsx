import { useState } from "react";
import rimeoraLogo from "@/imports/Black_White_Minimalist_Initials_Monogram_Jewelry_Logo.png";

type Page = string;
interface AuthProps {
  navigate: (page: Page) => void;
  variant: "login" | "register" | "forgot-password";
}

export default function Auth({ navigate, variant }: AuthProps) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [remember, setRemember] = useState(false);
  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <div
      className="min-h-[85vh] flex items-center justify-center px-4 py-12"
      style={{ backgroundColor: "#F7F1E8" }}
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <button onClick={() => navigate("home")}>
            <img src={rimeoraLogo} alt="RIMEORA" className="h-16 w-auto object-contain mx-auto mb-4" />
          </button>
          {variant === "login" && (
            <>
              <p className="text-xs tracking-[0.3em] mb-2" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>WELCOME BACK</p>
              <h1 className="text-3xl" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>Sign In</h1>
            </>
          )}
          {variant === "register" && (
            <>
              <p className="text-xs tracking-[0.3em] mb-2" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>JOIN RIMEORA</p>
              <h1 className="text-3xl" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>Create Account</h1>
            </>
          )}
          {variant === "forgot-password" && (
            <>
              <p className="text-xs tracking-[0.3em] mb-2" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>ACCOUNT RECOVERY</p>
              <h1 className="text-3xl" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>Reset Password</h1>
            </>
          )}
        </div>

        <div className="border p-8" style={{ borderColor: "#E9DED0" }}>
          {variant === "login" && (
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] tracking-[0.15em] mb-1.5 opacity-60"
                  style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>EMAIL ADDRESS</label>
                <input type="email" value={form.email} onChange={set("email")}
                  className="w-full px-4 py-3 border bg-white text-sm focus:outline-none"
                  style={{ borderColor: "#E9DED0", color: "#26221E", fontFamily: "var(--font-sans)" }} />
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.15em] mb-1.5 opacity-60"
                  style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>PASSWORD</label>
                <input type="password" value={form.password} onChange={set("password")}
                  className="w-full px-4 py-3 border bg-white text-sm focus:outline-none"
                  style={{ borderColor: "#E9DED0", color: "#26221E", fontFamily: "var(--font-sans)" }} />
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <div
                    className="w-4 h-4 border flex items-center justify-center cursor-pointer"
                    style={{ borderColor: "#E9DED0", backgroundColor: remember ? "#26221E" : "transparent" }}
                    onClick={() => setRemember(!remember)}
                  >
                    {remember && <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l3 3 5-6" stroke="#F7F1E8" strokeWidth="1.5" strokeLinecap="round" /></svg>}
                  </div>
                  <span className="text-xs opacity-60" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>Remember me</span>
                </label>
                <button onClick={() => navigate("forgot-password")} className="text-xs hover:opacity-60"
                  style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>
                  Forgot Password?
                </button>
              </div>
              <button
  onClick={() => {
  const savedUser = localStorage.getItem("rimeora_user");

  if (!savedUser) {
    alert("No account found. Please create an account first.");
    return;
  }
  const user = JSON.parse(savedUser);

  if (form.email.trim().toLowerCase() !== user.email.trim().toLowerCase()) {
    alert("Incorrect email address.");
    return;
  }

  if (form.password !== user.password) {
    alert("Incorrect password.");
    return;
  }

  navigate("account");
}}
                className="w-full py-4 text-xs tracking-[0.25em] font-semibold mt-2 hover:opacity-80"
                style={{ backgroundColor: "#26221E", color: "#F7F1E8", fontFamily: "var(--font-sans)" }}>
                LOGIN
              </button>
            </div>
          )}

          {variant === "register" && (
            <div className="space-y-4">
              {[
                { field: "name", label: "FULL NAME", type: "text" },
                { field: "email", label: "EMAIL ADDRESS", type: "email" },
                { field: "phone", label: "PHONE NUMBER", type: "tel" },
                { field: "password", label: "PASSWORD", type: "password" },
                { field: "confirm", label: "CONFIRM PASSWORD", type: "password" },
              ].map(({ field, label, type }) => (
                <div key={field}>
                  <label className="block text-[10px] tracking-[0.15em] mb-1.5 opacity-60"
                    style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{label}</label>
                  <input type={type} value={form[field as keyof typeof form]} onChange={set(field)}
                    className="w-full px-4 py-3 border bg-white text-sm focus:outline-none"
                    style={{ borderColor: "#E9DED0", color: "#26221E", fontFamily: "var(--font-sans)" }} />
                </div>
              ))}
              <button onClick={() => {
  if (!form.name || !form.email || !form.phone || !form.password || !form.confirm) {
    alert("Please fill all fields.");
    return;
  }

  if (form.password !== form.confirm) {
    alert("Passwords do not match.");
    return;
  }

  const newUser = {
    name: form.name,
    email: form.email,
    phone: form.phone,
    password: form.password,
    memberSince: new Date().toLocaleDateString("en-IN"),
  };

  localStorage.setItem("rimeora_user", JSON.stringify(newUser));

  alert("Account created successfully!");
  navigate("account");
}}
                className="w-full py-4 text-xs tracking-[0.25em] font-semibold mt-2 hover:opacity-80"
                style={{ backgroundColor: "#26221E", color: "#F7F1E8", fontFamily: "var(--font-sans)" }}>
                CREATE ACCOUNT
              </button>
            </div>
          )}

          {variant === "forgot-password" && (
            <div className="space-y-4">
              <p className="text-sm opacity-60 mb-4 leading-relaxed"
                style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
                Enter your email address and we'll send you a link to reset your password.
              </p>
              <div>
                <label className="block text-[10px] tracking-[0.15em] mb-1.5 opacity-60"
                  style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>EMAIL ADDRESS</label>
                <input type="email" value={form.email} onChange={set("email")}
                  className="w-full px-4 py-3 border bg-white text-sm focus:outline-none"
                  style={{ borderColor: "#E9DED0", color: "#26221E", fontFamily: "var(--font-sans)" }} />
              </div>
              <button
                className="w-full py-4 text-xs tracking-[0.25em] font-semibold hover:opacity-80"
                style={{ backgroundColor: "#26221E", color: "#F7F1E8", fontFamily: "var(--font-sans)" }}>
                SEND RESET LINK
              </button>
              <button onClick={() => navigate("login")} className="w-full text-xs opacity-50 hover:opacity-70 mt-1"
                style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
                ← Back to Login
              </button>
            </div>
          )}
        </div>

        {/* Toggle */}
        {variant === "login" && (
          <p className="text-center mt-5 text-xs opacity-60" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
            Don't have an account?{" "}
            <button onClick={() => navigate("register")} className="font-semibold underline underline-offset-2 opacity-100"
              style={{ color: "#B59663" }}>
              CREATE ACCOUNT
            </button>
          </p>
        )}
        {variant === "register" && (
          <p className="text-center mt-5 text-xs opacity-60" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
            Already have an account?{" "}
            <button onClick={() => navigate("login")} className="font-semibold underline underline-offset-2 opacity-100"
              style={{ color: "#B59663" }}>
              SIGN IN
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
