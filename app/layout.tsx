import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { ClickSparkle } from "../components/ClickSparkle";
import { Zen_Maru_Gothic } from "next/font/google";

const zenMaruGothic = Zen_Maru_Gothic({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "鈴咲のの official site",
  description:
    "鈴咲のの official site｜同人音楽・歌・ボイス・配信を中心に活動するアーティストの公式サイト。",
};

const navItems = [
  { href: "/", label: "Home" },
  { href: "/profile", label: "Profile" },
  { href: "/discography", label: "Discography" },
  { href: "/contact", label: "Contact" },
];

const footerLinks = [
  { href: "https://x.com/_suzukinono", label: "X" },
  { href: "https://www.youtube.com/@_suzukinono", label: "YouTube" },
  { href: "https://etoilefleur.booth.pm/", label: "BOOTH" },
  { href: "https://www.twitch.tv/suzukinono6", label: "Twitch" },
  { href: "https://nonochan.fanbox.cc/", label: "FANBOX" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={zenMaruGothic.className}>
      <body className="siteBody">
        <ClickSparkle />

        <header className="brandHeader">
          <div className="brandHeaderInner">
            <Link href="/" className="brandLogoWrap">
              <span className="brandLogoSub">official site</span>
              <span className="brandLogoMain">鈴咲のの</span>
            </Link>

            <nav className="brandNav">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="brandNavLink">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <main className="siteMain">{children}</main>

        <footer className="siteFooter">
          <div className="siteFooterInner">
            <div className="siteFooterBrand">
              <p className="siteFooterEyebrow">official site</p>
              <h2>鈴咲のの</h2>
              <p>
                同人音楽・歌・ボイス・配信を中心に、
                <br />
                自分らしい色でゆるやかに活動中。
              </p>
            </div>

            <div className="siteFooterNav">
              <p className="siteFooterTitle">Contents</p>
              <div className="siteFooterLinks">
                <Link href="/">Home</Link>
                <Link href="/profile">Profile</Link>
                <Link href="/discography">Discography</Link>
                <Link href="/contact">Contact</Link>
              </div>
            </div>

            <div className="siteFooterNav">
              <p className="siteFooterTitle">Links</p>
              <div className="siteFooterLinks">
                {footerLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <p className="siteFooterCopy">© 2026 鈴咲のの official site</p>
        </footer>
      </body>
    </html>
  );
}
