const Captions = {
  appTitle: "NTT Mini App",
  welcome: "Welcome",
  home: "Home",
  products: "Product",
  logout: "Logout",
}

const navItems = [
  { label: Captions.home, to: "/", icon: "🏠" },
  { label: Captions.products, to: "/products", icon: "📦" },
]

export const variablesLayout = {
  Captions,
  navItems,
}
