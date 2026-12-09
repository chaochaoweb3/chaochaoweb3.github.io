// 假备份目录的“文件清单”：标称总量约 12.8 亿条，是原作 6 亿的两倍多。
// 实际数据全部为请求时现生成（流式），标称多少就能生成多少，不占任何存储。
const CATALOG = [
  { path: "/users_2026.sql",         type: "sql",  parts: 14, rowsPerPart: 20000000, date: "2026-11-30 02:14" },
  { path: "/member_backup.csv",      type: "csv",  parts: 8,  rowsPerPart: 20000000, date: "2026-11-28 03:40" },
  { path: "/db_full_20261130.json",  type: "json", parts: 12, rowsPerPart: 20000000, date: "2026-11-30 02:31" },
  { path: "/orders_2025.csv",        type: "csv",  parts: 8,  rowsPerPart: 25000000, date: "2026-11-15 01:12" },
  { path: "/id_verified.csv",        type: "csv",  parts: 6,  rowsPerPart: 20000000, date: "2026-11-20 04:55" },
  { path: "/vip_customers.csv",      type: "csv",  parts: 1,  rowsPerPart: 4000000,  date: "2026-11-25 23:02" },
  { path: "/loan_applicants.csv",    type: "csv",  parts: 6,  rowsPerPart: 18000000, date: "2026-11-18 02:47" },
  { path: "/express_addresses.sql",  type: "sql",  parts: 7,  rowsPerPart: 30000000, date: "2026-11-27 03:19" },
];

function totalRows() {
  return CATALOG.reduce((s, f) => s + f.parts * f.rowsPerPart, 0);
}
function fakeSize(rows) {
  const gb = rows * 210 / 1e9; // 约 210 字节/条
  return gb >= 1 ? gb.toFixed(1) + "G" : Math.round(gb * 1024) + "M";
}
if (typeof module !== "undefined") module.exports = { CATALOG, totalRows, fakeSize };
