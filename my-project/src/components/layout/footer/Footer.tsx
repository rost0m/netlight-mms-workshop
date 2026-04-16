import { Link } from "@/i18n/navigation";

const footerLinks = {
  "Customer Service": [
    { label: "Shipping & Delivery", href: "/" },
    { label: "Returns & Refunds", href: "/" },
    { label: "Order Tracking", href: "/" },
    { label: "FAQ", href: "/" }
  ],
  "Company": [
    { label: "About Us", href: "/" },
    { label: "Careers", href: "/" },
    { label: "Press", href: "/" },
    { label: "Sustainability", href: "/" }
  ],
  "Shop": [
    { label: "All Products", href: "/products" },
    { label: "Deals", href: "/products" },
    { label: "New Arrivals", href: "/products" },
    { label: "Top Sellers", href: "/products" }
  ],
  "Legal": [
    { label: "Privacy Policy", href: "/" },
    { label: "Terms of Service", href: "/" },
    { label: "Cookie Settings", href: "/" },
    { label: "Impressum", href: "/" }
  ]
};

const paymentMethods = ["Visa", "Mastercard", "PayPal", "Apple Pay", "Klarna"];

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-3 text-sm font-bold uppercase tracking-wider">{title}</h3>
              <ul className="space-y-2">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      prefetch={false}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-6 md:flex-row">
          <Link href="/">
            <span className="rounded-md bg-red-600 px-2 py-1 text-sm font-extrabold text-white">
              ELECTRO
            </span>
            <span className="ml-1 text-sm font-extrabold">SHOP</span>
          </Link>

          <div className="flex flex-wrap justify-center gap-2">
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="rounded border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground"
              >
                {method}
              </span>
            ))}
          </div>

          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} ElectroShop. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
