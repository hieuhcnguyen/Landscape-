// All words shown in the app live here, so the app can be translated later
// (for example to Vietnamese) by changing only this file.
// Rule: plain words only. Say "Money owed", not "Accounts receivable".

export const text = {
  appName: "Yard Work",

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
  money: {
    title: "Money",
    empty: "Money owed will show here soon.",
  },
  add: {
    title: "Add",
    empty: "Buttons to add clients, jobs, and expenses will show here soon.",
  },
} as const;
