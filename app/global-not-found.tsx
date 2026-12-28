import { Lora } from "next/font/google"
import { NotFoundPage } from "@/components/not-found-page"
import "./globals.css"

const lora = Lora({ subsets: ["latin"], variable: "--font-lora", display: "swap" })

// Any address that is not under a language, for example /nothing-here. Answers 404 with noindex.
// The language comes from the address when it starts with one.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={lora.variable}>
      <head>
        <title>404 | Lama di Luna</title>
      </head>
      <body className="antialiased">
        <main>
          <NotFoundPage />
        </main>
      </body>
    </html>
  )
}
