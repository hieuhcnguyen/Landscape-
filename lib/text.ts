// All words shown in the app live here, in English (en) and Vietnamese (vi).
// Rule: plain words only. Say "Money owed", not "Accounts receivable".
//
// To add a new word: add it to `en`, then TypeScript will show an error in
// `vi` until you add the Vietnamese too. So no screen can be half-translated.
//
// How to use it:
//   Server Component / Server Action:  const text = await getText();  (lib/i18n.ts)
//   Client Component ("use client"):   const text = useText();       (components/LanguageProvider.tsx)

export const LANGS = ["en", "vi"] as const;
export type Lang = (typeof LANGS)[number]; // "en" | "vi"

const en = {
  appName: "Yard Work",

  language: {
    // The switch button shows the language you'd switch TO, in that language.
    switchTo: "Tiếng Việt",
    switchLabel: "Change language",
  },

  login: {
    title: "Log in",
    email: "Email",
    password: "Password",
    button: "Log in",
    loading: "Logging in…",
    wrongPassword: "Wrong email or password. Try again.",
    somethingWrong: "Something went wrong. Check your internet and try again.",
  },

  logout: "Log out",

  nav: {
    today: "Today",
    clients: "Clients",
    money: "Money",
    add: "Add",
  },

  today: {
    title: "Today",
    empty: "Jobs will show here soon.",
  },
  clients: {
    title: "Clients",
    searchLabel: "Search clients",
    searchPlaceholder: "Name, phone, or address",
    clearSearch: "Clear search",
    noClients: "No clients yet. Add one from the ➕ Add tab.",
    noMatch: "No client matches that.",
    loadError: "Couldn't load clients. Check your internet and try again.",
  },
  client: {
    back: "Clients",
    call: "Call",
    noPhone: "No phone number",
    addresses: "Addresses",
    noAddresses: "No address yet",
    openMap: "Tap for map",
    notes: "Notes",
    upcomingJobs: "Upcoming jobs",
    upcomingJobsSoon: "Jobs will show here soon.",
    moneyOwed: "Money owed",
    moneyOwedSoon: "Money owed will show here soon.",
    notFound: "We couldn't find that client.",
    loadError: "Couldn't load this client. Check your internet and try again.",
  },
  money: {
    title: "Money",
    empty: "Money owed will show here soon.",
  },
  add: {
    title: "Add",
    empty: "Buttons to add clients, jobs, and expenses will show here soon.",
  },
};

/** The shape every language must match (same keys as English). */
export type Text = typeof en;

const vi: Text = {
  appName: "Yard Work",

  language: {
    switchTo: "English",
    switchLabel: "Đổi ngôn ngữ",
  },

  login: {
    title: "Đăng nhập",
    email: "Email",
    password: "Mật khẩu",
    button: "Đăng nhập",
    loading: "Đang đăng nhập…",
    wrongPassword: "Sai email hoặc mật khẩu. Thử lại nhé.",
    somethingWrong: "Có lỗi rồi. Kiểm tra mạng rồi thử lại.",
  },

  logout: "Đăng xuất",

  nav: {
    today: "Hôm nay",
    clients: "Khách",
    money: "Tiền",
    add: "Thêm",
  },

  today: {
    title: "Hôm nay",
    empty: "Việc làm sẽ hiện ở đây.",
  },
  clients: {
    title: "Khách hàng",
    searchLabel: "Tìm khách hàng",
    searchPlaceholder: "Tên, số điện thoại, hoặc địa chỉ",
    clearSearch: "Xóa tìm kiếm",
    noClients: "Chưa có khách hàng. Thêm ở mục ➕ Thêm.",
    noMatch: "Không tìm thấy khách nào.",
    loadError: "Không tải được danh sách khách. Kiểm tra mạng rồi thử lại.",
  },
  client: {
    back: "Khách hàng",
    call: "Gọi",
    noPhone: "Không có số điện thoại",
    addresses: "Địa chỉ",
    noAddresses: "Chưa có địa chỉ",
    openMap: "Bấm để xem bản đồ",
    notes: "Ghi chú",
    upcomingJobs: "Việc sắp tới",
    upcomingJobsSoon: "Việc làm sẽ hiện ở đây.",
    moneyOwed: "Tiền còn nợ",
    moneyOwedSoon: "Tiền còn nợ sẽ hiện ở đây.",
    notFound: "Không tìm thấy khách này.",
    loadError: "Không tải được thông tin khách. Kiểm tra mạng rồi thử lại.",
  },
  money: {
    title: "Tiền",
    empty: "Tiền còn nợ sẽ hiện ở đây.",
  },
  add: {
    title: "Thêm",
    empty: "Nút thêm khách, việc làm, và chi phí sẽ hiện ở đây.",
  },
};

export const texts: Record<Lang, Text> = { en, vi };

export function isLang(value: unknown): value is Lang {
  return LANGS.includes(value as Lang);
}
