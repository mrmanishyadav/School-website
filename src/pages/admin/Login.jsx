function Login() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft">
        <h2 className="text-2xl font-semibold text-slate-900">Admin Login</h2>
        <p className="mt-3 text-slate-600">Authenticate to manage the school website content.</p>
        <form className="mt-8 space-y-4">
          <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none" placeholder="Email" />
          <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none" placeholder="Password" type="password" />
          <button className="w-full rounded-full bg-primary px-4 py-3 font-semibold text-white">Sign In</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
