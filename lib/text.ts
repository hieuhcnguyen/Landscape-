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
    edit: "Edit",
    editAddress: "Edit address",
    addAddress: "Add address",
    // Green message after a form saves (?done=... in the URL)
    done: {
      added: "Client added ✓",
      saved: "Changes saved ✓",
      addressAdded: "Address added ✓",
      addressSaved: "Address saved ✓",
    },
    notFound: "We couldn't find that client.",
    loadError: "Couldn't load this client. Check your internet and try again.",
  },
  errorPage: {
    message: "Something went wrong. Check your internet and try again.",
    retry: "Try again",
  },
  // Shared by every form.
  form: {
    back: "Back",
    moreDetails: "More details",
    saving: "Saving…",
    // Errors (keys must match FormErrorKey in types/form.ts)
    nameRequired: "Please type a name.",
    addressRequired: "Please type an address.",
    emailInvalid: "This email doesn't look right.",
    saveFailed: "Couldn't save. Check your internet and try again.",
    notLoggedIn: "Please log in again.",
    notFound: "This client or address doesn't exist anymore.",
  },
  // Field labels for the client forms.
  clientForm: {
    name: "Name",
    phone: "Phone",
    address: "Address",
    email: "Email",
    notes: "Notes about the client",
    addressNotes: "Notes about this address (gate code, dog…)",
  },
  addClient: {
    title: "New client",
    save: "Save client",
  },
  editClient: {
    title: "Edit client",
    save: "Save changes",
  },
  propertyForm: {
    addTitle: "Add address",
    editTitle: "Edit address",
    address: "Address",
    notes: "Notes (gate code, dog…)",
    saveNew: "Save address",
    saveEdit: "Save changes",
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
    edit: "Sửa",
    editAddress: "Sửa địa chỉ",
    addAddress: "Thêm địa chỉ",
    done: {
      added: "Đã thêm khách ✓",
      saved: "Đã lưu ✓",
      addressAdded: "Đã thêm địa chỉ ✓",
      addressSaved: "Đã lưu địa chỉ ✓",
    },
    notFound: "Không tìm thấy khách này.",
    loadError: "Không tải được thông tin khách. Kiểm tra mạng rồi thử lại.",
  },
  errorPage: {
    message: "Có lỗi rồi. Kiểm tra mạng rồi thử lại.",
    retry: "Thử lại",
  },
  form: {
    back: "Quay lại",
    moreDetails: "Thêm chi tiết",
    saving: "Đang lưu…",
    nameRequired: "Vui lòng nhập tên.",
    addressRequired: "Vui lòng nhập địa chỉ.",
    emailInvalid: "Email này có vẻ không đúng.",
    saveFailed: "Không lưu được. Kiểm tra mạng rồi thử lại.",
    notLoggedIn: "Vui lòng đăng nhập lại.",
    notFound: "Không tìm thấy khách hoặc địa chỉ này nữa.",
  },
  clientForm: {
    name: "Tên",
    phone: "Số điện thoại",
    address: "Địa chỉ",
    email: "Email",
    notes: "Ghi chú về khách",
    addressNotes: "Ghi chú về địa chỉ (mã cổng, có chó…)",
  },
  addClient: {
    title: "Khách mới",
    save: "Lưu khách",
  },
  editClient: {
    title: "Sửa thông tin khách",
    save: "Lưu thay đổi",
  },
  propertyForm: {
    addTitle: "Thêm địa chỉ",
    editTitle: "Sửa địa chỉ",
    address: "Địa chỉ",
    notes: "Ghi chú (mã cổng, có chó…)",
    saveNew: "Lưu địa chỉ",
    saveEdit: "Lưu thay đổi",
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
