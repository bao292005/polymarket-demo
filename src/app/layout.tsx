import "./globals.css";
import Providers from "@/app/providers";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";



export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-[#0f141b] text-white">
        <Providers>
          <div className="bg-slate-950 text-white">
            <NavBar />
            <main>{children}</main>
            <Footer />
          </div>
          
        </Providers>
      </body>
    </html>
  )
}
