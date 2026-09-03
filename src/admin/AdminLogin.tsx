type AdminLoginProps = {
  navigate: (page: string) => void;
};

export default function AdminLogin({ navigate }: AdminLoginProps) {
  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = new FormData(e.currentTarget);
    const email = form.get("email") as string;
    const password = form.get("password") as string;

    // Temporary frontend login check.
    // Real production authentication will be connected to a backend later.
    if (
      email === "admin@rimeora.com" &&
      password === "Rimeora@Admin123"
    ) {
      localStorage.setItem("rimeora_admin", "true");
      navigate("admin");
    } else {
      alert("Invalid admin credentials");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ backgroundColor: "#F7F1E8" }}
    >
      <div
        className="w-full max-w-md border p-8"
        style={{
          backgroundColor: "#F7F1E8",
          borderColor: "#E9DED0",
        }}
      >
        <p
          className="text-xs tracking-[0.3em] mb-2"
          style={{
            color: "#B59663",
            fontFamily: "var(--font-sans)",
          }}
        >
          RIMEORA
        </p>

        <h1
          className="text-3xl mb-2"
          style={{
            color: "#26221E",
            fontFamily: "var(--font-serif)",
          }}
        >
          Admin Login
        </h1>

        <p
          className="text-sm opacity-60 mb-8"
          style={{
            color: "#26221E",
            fontFamily: "var(--font-sans)",
          }}
        >
          Sign in to access the administration panel.
        </p>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label
              className="block text-xs tracking-[0.15em] mb-2"
              style={{ color: "#26221E" }}
            >
              EMAIL
            </label>

            <input
              name="email"
              type="email"
              required
              className="w-full border px-4 py-3 outline-none"
              style={{
                borderColor: "#E9DED0",
                backgroundColor: "#FFFFFF",
                color: "#26221E",
              }}
              placeholder="Admin email"
            />
          </div>

          <div>
            <label
              className="block text-xs tracking-[0.15em] mb-2"
              style={{ color: "#26221E" }}
            >
              PASSWORD
            </label>

            <input
              name="password"
              type="password"
              required
              className="w-full border px-4 py-3 outline-none"
              style={{
                borderColor: "#E9DED0",
                backgroundColor: "#FFFFFF",
                color: "#26221E",
              }}
              placeholder="Admin password"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 text-xs tracking-[0.2em] font-semibold"
            style={{
              backgroundColor: "#26221E",
              color: "#F7F1E8",
            }}
          >
            LOGIN TO ADMIN
          </button>
        </form>

        <button
          type="button"
          onClick={() => navigate("home")}
          className="w-full mt-4 py-3 text-xs tracking-[0.15em] border"
          style={{
            borderColor: "#E9DED0",
            color: "#26221E",
          }}
        >
          BACK TO STORE
        </button>
      </div>
    </div>
  );
}