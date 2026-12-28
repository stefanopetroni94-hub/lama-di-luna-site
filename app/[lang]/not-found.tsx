import { NotFoundPage } from "@/components/not-found-page"

// A wrong address under a language, for example /it/camere/x. It answers 404 and Next adds noindex.
export default function NotFound() {
  return <NotFoundPage />
}
