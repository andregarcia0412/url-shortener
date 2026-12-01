import { useEffect, useState } from "react";
import { healthService } from "./api/health.service";
import { LinkService } from "./api/link.service";
import { Button } from "./components/Button";
import { ErrorMessage } from "./components/ErrorMessage";
import { Header } from "./components/Header";
import { Input } from "./components/Input";
import { ResultCard } from "./components/ResultCard";
import { UrlSchema } from "./validations/url.schema";

function App() {
  const [text, setText] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [shortenedUrl, setShortenedUrl] = useState<string | null>(null);

  useEffect(() => {
    const pingHealth = async () => {
      await healthService.ping();
    };

    pingHealth();
  }, []);

  const handleSubmit = async () => {
    const parsed = UrlSchema.safeParse({ url: text });

    if (!parsed.success) {
      setErrorMessage(parsed.error.issues[0].message);
      return;
    }

    setErrorMessage(null);
    setLoading(true);
    try {
      const { shortCode } = await LinkService.generateShortUrl({
        originalUrl: parsed.data?.url,
      });

      setShortenedUrl(shortCode);
      console.log(shortCode);
    } catch (e) {
      setErrorMessage(e instanceof Error ? e.message : "Unknown Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <main className="flex flex-col items-center min-h-dvh bg-bg text-ink px-4 pt-12 sm:pt-24">
        <section className="flex flex-col w-full max-w-xl gap-4">
          <div>
            <h1 className="text-3xl sm:text-[42px] font-semibold text-ink">
              Shorten a link.
            </h1>
            <p className="text-[16px] text-muted">
              Paste a URL and get an eight-character link. No account, no setup,
              just the link.
            </p>
          </div>

          {!shortenedUrl ? (
            <article className="flex flex-col gap-2">
              <form
                className="flex flex-col sm:flex-row sm:items-center gap-2"
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSubmit();
                }}
              >
                <Input text={text} setText={setText} />
                <Button
                  text="Shorten"
                  loading={loading}
                  type="submit"
                />
              </form>

              {errorMessage && <ErrorMessage message={errorMessage} />}
            </article>
          ) : (
            <ResultCard
              url={shortenedUrl}
              onReturnClick={() => setShortenedUrl(null)}
            />
          )}
        </section>
      </main>
    </>
  );
}

export default App;
