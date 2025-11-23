export default function AdminLogin() {
  return (
    <div className="mx-auto max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-sm">
      <h1 className="text-xl font-semibold">Admin Login</h1>
      <form className="space-y-3">
        <input className="w-full rounded border px-3 py-2" placeholder="Email" />
        <input className="w-full rounded border px-3 py-2" placeholder="Password" type="password" />
        <button className="w-full rounded bg-blue-600 py-2 text-sm font-semibold text-white">Sign in</button>
      </form>
    </div>
  );
}
