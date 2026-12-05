
import { useEffect, useState } from "react";
import {
  Eye,
  EyeOff,
  Copy,
  Search,
  Plus,
  ShieldCheck,
  KeyRound,
  Mail,
  Globe,
  LockKeyhole,
} from "lucide-react";
import { useNavigate } from "react-router";

const Vault = () => {
  const [accounts, setAccounts] = useState([]);
  const [visiblePasswords, setVisiblePasswords] = useState({});
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  // Read data from localStorage
  useEffect(() => {
    try {
      const storedData = JSON.parse(
        localStorage.getItem("User") || "[]"
      );

      setAccounts(Array.isArray(storedData) ? storedData : []);
    } catch (error) {
      console.error("Unable to read saved accounts:", error);
      setAccounts([]);
    }
  }, []);

  // Toggle password visibility
  const togglePassword = (index) => {
    setVisiblePasswords((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  // Copy data
  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  // Search accounts
  const filteredAccounts = accounts.filter((account) =>
    account.serviceName?.toLowerCase().includes(search.toLowerCase()) ||
    account.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-950 px-4 py-6 text-white sm:px-6 sm:py-8 lg:px-8 xl:px-10">

      <div className="mx-auto w-full max-w-6xl">

        {/* Header */}
        <div className="mb-7 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">

          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2 text-sky-400">
              <ShieldCheck size={18} />

              <span className="text-xs font-semibold uppercase tracking-widest">
                Secure Vault
              </span>
            </div>

            <h1 className="text-2xl font-bold sm:text-3xl">
              My Vault
            </h1>

            <p className="mt-1.5 text-xs text-slate-400 sm:text-sm">
              All your saved passwords in one secure place.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/home")}
            className="cursor-pointer flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 sm:w-auto sm:shrink-0"
          >
            <Plus size={18} />
            Add Password
          </button>

        </div>

        {/* Stats */}
        <div className="mb-6 grid grid-cols-1 gap-3 sm:mb-7 sm:grid-cols-2 sm:gap-4">

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">

              <div>
                <p className="text-xs text-slate-400 sm:text-sm">
                  Total Saved Passwords
                </p>

                <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                  {accounts.length}
                </h2>
              </div>

              <div className="rounded-xl bg-sky-500/10 p-3 text-sky-400">
                <KeyRound size={22} />
              </div>

            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">

              <div>
                <p className="text-xs text-slate-400 sm:text-sm">
                  Vault Status
                </p>

                <h2 className="mt-2 text-lg font-semibold text-emerald-400 sm:text-xl">
                  Active
                </h2>
              </div>

              <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-400">
                <ShieldCheck size={22} />
              </div>

            </div>
          </div>

        </div>

        {/* Search */}
        <div className="mb-6 flex min-w-0 items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 px-3 py-3 sm:px-4">

          <Search size={19} className="shrink-0 text-slate-500" />

          <input
            type="text"
            placeholder="Search service or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="min-w-0 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
          />

        </div>

        {/* Vault Heading */}
        <div className="mb-4 flex items-center justify-between gap-3">

          <div className="min-w-0">
            <h2 className="text-base font-semibold sm:text-lg">
              Saved Accounts
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Manage your stored credentials
            </p>
          </div>

          <span className="shrink-0 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-400 sm:px-3">
            {filteredAccounts.length} Accounts
          </span>

        </div>

        {/* Password Cards */}
        {filteredAccounts.length > 0 ? (

          <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2">

            {filteredAccounts.map((account, index) => (

              <div
                key={index}
                className="min-w-0 rounded-2xl border border-slate-800 bg-slate-900 p-4 transition hover:border-sky-500/40 sm:p-5"
              >

                {/* Service Header */}
                <div className="mb-5 flex min-w-0 items-center justify-between gap-3">

                  <div className="flex min-w-0 items-center gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 sm:h-12 sm:w-12">
                      <Globe size={22} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] font-medium tracking-wider text-slate-500 sm:text-xs">
                        SERVICE NAME
                      </p>

                      <h3 className="mt-1 truncate text-base font-semibold text-white sm:text-lg">
                        {account.serviceName}
                      </h3>
                    </div>

                  </div>

                  <span className="shrink-0 rounded-lg bg-emerald-500/10 px-2 py-1 text-[10px] font-medium text-emerald-400 sm:px-2.5 sm:text-xs">
                    Saved
                  </span>

                </div>

                <div className="space-y-3 sm:space-y-4">

                  {/* Email */}
                  <div className="min-w-0">

                    <label className="mb-2 flex items-center gap-2 text-[10px] font-medium tracking-wider text-slate-500 sm:text-xs">
                      <Mail size={14} />
                      EMAIL ADDRESS
                    </label>

                    <div className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950 px-3 py-3">

                      <p className="min-w-0 flex-1 truncate text-xs text-slate-300 sm:text-sm">
                        {account.email}
                      </p>

                      <button
                        type="button"
                        onClick={() => copyText(account.email)}
                        title="Copy email"
                        aria-label="Copy email"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-800 hover:text-sky-400"
                      >
                        <Copy size={16} />
                      </button>

                    </div>
                  </div>

                  {/* Password */}
                  <div className="min-w-0">

                    <label className="mb-2 flex items-center gap-2 text-[10px] font-medium tracking-wider text-slate-500 sm:text-xs">
                      <LockKeyhole size={14} />
                      PASSWORD
                    </label>

                    <div className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950 px-3 py-3">

                      <p className="min-w-0 flex-1 truncate font-mono text-xs text-slate-300 sm:text-sm">
                        {visiblePasswords[index]
                          ? account.password
                          : "••••••••••••"}
                      </p>

                      <div className="flex shrink-0 items-center gap-1">

                        <button
                          type="button"
                          onClick={() => togglePassword(index)}
                          title="Show or hide password"
                          aria-label="Toggle password visibility"
                          className="flex h-8 w-8 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-800 hover:text-sky-400"
                        >
                          {visiblePasswords[index] ? (
                            <EyeOff size={17} />
                          ) : (
                            <Eye size={17} />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => copyText(account.password)}
                          title="Copy password"
                          aria-label="Copy password"
                          className="flex h-8 w-8 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-800 hover:text-sky-400"
                        >
                          <Copy size={16} />
                        </button>

                      </div>

                    </div>
                  </div>

                </div>

              </div>

            ))}

          </div>

        ) : (

          /* Empty State */
          <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/50 px-4 py-12 text-center sm:px-5 sm:py-16">

            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-800 text-slate-500 sm:h-14 sm:w-14">
              <KeyRound size={25} />
            </div>

            <h3 className="text-base font-semibold text-white sm:text-lg">
              {search ? "No accounts found" : "Your vault is empty"}
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-500 sm:text-sm">
              {search
                ? "Try searching with a different service name or email."
                : "Start saving your login credentials to manage them here."}
            </p>

          </div>

        )}

        <p className="mt-7 text-center text-[10px] text-slate-600 sm:mt-8 sm:text-xs">
          Keep your credentials protected and secure.
        </p>

      </div>
    </div>
  );
};

export default Vault;
