import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AccountDetailProvider } from "@/components/accounts/account-detail-context";
import { AppShell } from "@/components/layout/app-shell";
import { TransactionDetailProvider } from "@/components/transactions/transaction-detail-context";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UniFi — Personal finance overview",
  description: "Prototype dashboard for the UniFi personal finance assistant.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <AccountDetailProvider>
          <TransactionDetailProvider>
            <AppShell>{children}</AppShell>
          </TransactionDetailProvider>
        </AccountDetailProvider>
      </body>
    </html>
  );
}
