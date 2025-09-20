import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import InvoiceModal from "../components/InvoiceModal";
import { useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { fmtDate, fmtMoney } from "../lib/format";
import { useNavigate, useParams, Link } from "react-router-dom";

type Inv = {
  id: number;
  vendorName: string;
  amount: string | number;
  dueDate: string;
  description: string;
  paid: boolean;
  createdAt?: string;
  userId: number;
};

type ListResponse = {
  data: Inv[];
  meta: { page: number; pageSize: number; total: number; pages: number };
};

async function fetchInvoices(page: number, pageSize: number): Promise<ListResponse> {
  const { data } = await api.get<ListResponse>("/invoices", { params: { page, pageSize } });
  return data;
}

export default function Invoices() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<Inv | null>(null);

  const { data, isLoading, isFetching } = useQuery<ListResponse>({
    queryKey: ["invoices", page, pageSize],
    queryFn: () => fetchInvoices(page, pageSize),
    placeholderData: (prev) => prev,
  });

  const rows = data?.data ?? [];
  const meta = data?.meta;

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return rows;
    return rows.filter((d: Inv) => d.vendorName.toLowerCase().includes(s) || d.description.toLowerCase().includes(s));
  }, [q, rows]);

  useEffect(() => {
    let cancel = false;
    (async () => {
      if (!id) { setSelected(null); return; }
      try {
        const { data } = await api.get<Inv>(`/invoices/${id}`);
        if (!cancel) setSelected(data);
      } catch {
        navigate("/invoices", { replace: true });
      }
    })();
    return () => { cancel = true; };
  }, [id, navigate]);

  useEffect(() => { setPage(1); }, [pageSize]);

  return (
    <div className="min-h-screen grid grid-cols-[260px_1fr] bg-gray-100">
      {/* SIDEBAR */}
      <aside className="bg-gradient-to-b from-indigo-200 to-indigo-300 px-5 py-6">
        <div className="bg-white rounded-2xl shadow p-4 w-36 text-center font-extrabold tracking-tight">LOGO</div>

        <nav className="mt-6 space-y-1 text-gray-900">
          <Link to="/" className="block px-3 py-2 rounded-xl hover:bg-white/60">Home</Link>
          <Link to="/invoices" className="block px-3 py-2 rounded-xl bg-white/70 font-semibold">Invoices</Link>
          <span className="block px-3 py-2 rounded-xl text-gray-500 cursor-not-allowed">Bills</span>
          <span className="block px-3 py-2 rounded-xl text-gray-500 cursor-not-allowed">Expenses</span>
          <span className="block px-3 py-2 rounded-xl text-gray-500 cursor-not-allowed">Reports</span>
        </nav>
      </aside>

      {/* MAIN */}
      <main className="min-w-0">
        {/* TOPBAR */}
        <header className="flex items-center gap-3 px-6 py-4">
          {/* <button className="bg-white rounded-xl shadow px-3 py-2">≡</button> */}

          <div className="text-gray-500 mr-auto">
            Home <span className="mx-1">/</span> <b className="text-gray-900">Invoices</b>
          </div>

          <div className="flex items-center gap-2 bg-white rounded-full shadow px-3 py-2 w-[420px] max-w-[42vw]">
            <span className="opacity-60"></span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search"
              className="w-full bg-transparent outline-none"
            />
            {/* <button className="opacity-70">⋯</button> */}
          </div>

          <div className="flex items-center gap-2">
            {/* <button className="bg-white rounded-xl shadow px-3 py-2"></button>
            <button className="bg-white rounded-xl shadow px-3 py-2"></button> */}
            <button className="bg-white rounded-xl shadow px-3 py-2" onClick={() => dispatch(logout())}>Logout</button>
            {/* <img className="w-9 h-9 rounded-full shadow object-cover" src="/avatar.png" alt="User" /> */}
          </div>
        </header>

        {/* CARD + TABLE */}
        <section className="px-6 pb-8">
          <div className="bg-white rounded-3xl shadow overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4">
              <div className="text-lg font-semibold">Invoices</div>
              <div className="flex items-center gap-3">
                <label className="text-sm text-gray-600">Rows:</label>
                <select
                  className="border rounded-lg px-2 py-1"
                  value={pageSize}
                  onChange={(e) => setPageSize(Number(e.target.value))}
                >
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                </select>
                {/* <button className="bg-indigo-600 text-white rounded-xl px-3 py-2">+ New</button> */}
              </div>
            </div>

            <div className="overflow-auto">
              {isLoading ? (
                <div className="p-6">Loading…</div>
              ) : (
                <table className="min-w-full text-left border-separate border-spacing-0">
                  <thead className="sticky top-0 z-10">
                    <tr className="bg-indigo-500 text-white">
                      <th className="p-3 font-semibold w-10">
                        <input type="checkbox" />
                      </th>
                      <th className="p-3 font-semibold">Date</th>
                      <th className="p-3 font-semibold">Payee</th>
                      <th className="p-3 font-semibold">Description</th>
                      <th className="p-3 font-semibold">Due Date</th>
                      <th className="p-3 font-semibold">Amount</th>
                      <th className="p-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.length === 0 ? (
                      <tr>
                        <td className="p-4 text-gray-500" colSpan={7}>
                          {q ? "No results on this page for your search." : "No invoices."}
                        </td>
                      </tr>
                    ) : (
                      filtered.map((inv) => (
                        <tr
                          key={inv.id}
                          className="border-b last:border-0 hover:bg-gray-50 cursor-pointer"
                          onClick={() => navigate(`/invoices/${inv.id}`)}
                        >
                          <td className="p-3"><input type="checkbox" /></td>
                          <td className="p-3">{fmtDate(inv.createdAt ?? inv.dueDate)}</td>
                          <td className="p-3 text-indigo-700 underline">{inv.vendorName}</td>
                          <td className="p-3">{inv.description}</td>
                          <td className="p-3">{fmtDate(inv.dueDate)}</td>
                          <td className="p-3">{fmtMoney(inv.amount)}</td>
                          <td className="p-3">
                            <span
                              className={[
                                "px-3 py-1 rounded-full text-xs font-semibold",
                                inv.paid ? "bg-green-100 text-green-700"
                                         : "bg-indigo-100 text-indigo-700",
                              ].join(" ")}
                            >
                              {inv.paid ? "Paid" : "Open"}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              )}
            </div>

            {meta && (
              <div className="flex items-center justify-between px-5 py-3 border-t text-sm">
                <div className="text-gray-600">
                  Page {meta.page} / {meta.pages} • Total {meta.total}
                  {isFetching && <span className="ml-2 text-gray-400">(updating…)</span>}
                </div>
                <div className="flex gap-2">
                  <button
                    className="px-3 py-1 rounded-lg border bg-white disabled:opacity-50"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={meta.page <= 1}
                  >
                    Prev
                  </button>
                  <button
                    className="px-3 py-1 rounded-lg border bg-white disabled:opacity-50"
                    onClick={() => setPage((p) => Math.min(meta.pages, p + 1))}
                    disabled={meta.page >= meta.pages}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* MODAL */}
        <InvoiceModal
          open={!!selected}
          invoice={selected ?? undefined}
          onClose={() => {
            setSelected(null);
            navigate("/invoices");
          }}
        />
      </main>
    </div>
  );
}
