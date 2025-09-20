export const fmtMoney = (n: number | string) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })
    .format(typeof n === "string" ? Number(n) : n);

export const fmtDate = (d: string) =>
  new Date(d).toLocaleDateString("en-US");
