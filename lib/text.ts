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
    newClient: "New client",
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
    added: "Client added ✓",
    notFound: "We couldn't find that client.",
    loadError: "Couldn't load this client. Check your internet and try again.",
  },
  addClient: {
    title: "New client",
    back: "Back",
    name: "Name",
    phone: "Phone",
    address: "Address",
    moreDetails: "More details",
    email: "Email",
    notes: "Notes about the client",
    addressNotes: "Notes about this address (gate code, dog…)",
    save: "Save client",
    saving: "Saving…",
    // Errors (keys must match AddClientError in app/(tabs)/clients/new/actions.ts)
    nameRequired: "Please type a name.",
    addressRequired: "Please type an address.",
    emailInvalid: "This email doesn't look right.",
    saveFailed: "Couldn't save. Check your internet and try again.",
    notLoggedIn: "Please log in again.",
  },
  money: {
    title: "Money",
    empty: "Money owed will show here soon.",
  },
  add: {
    title: "Add",
    newClient: "New Client",
    comingSoon: "New Job and New Expense will show here soon.",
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
    newClient: "Thêm khách",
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
    added: "Đã thêm khách ✓",
    notFound: "Không tìm thấy khách này.",
    loadError: "Không tải được thông tin khách. Kiểm tra mạng rồi thử lại.",
  },
  addClient: {
    title: "Khách mới",
    back: "Quay lại",
    name: "Tên",
    phone: "Số điện thoại",
    address: "Địa chỉ",
    moreDetails: "Thêm chi tiết",
    email: "Email",
    notes: "Ghi chú về khách",
    addressNotes: "Ghi chú về địa chỉ (mã cổng, có chó…)",
    save: "Lưu khách",
    saving: "Đang lưu…",
    nameRequired: "Vui lòng nhập tên.",
    addressRequired: "Vui lòng nhập địa chỉ.",
    emailInvalid: "Email này có vẻ không đúng.",
    saveFailed: "Không lưu được. Kiểm tra mạng rồi thử lại.",
    notLoggedIn: "Vui lòng đăng nhập lại.",
  },
  money: {
    title: "Tiền",
    empty: "Tiền còn nợ sẽ hiện ở đây.",
  },
  add: {
    title: "Thêm",
    newClient: "Khách mới",
    comingSoon: "Nút Việc mới và Chi phí mới sẽ hiện ở đây.",
  },
};

export const texts: Record<Lang, Text> = { en, vi };

export function isLang(value: unknown): value is Lang {
  return LANGS.includes(value as Lang);
}
