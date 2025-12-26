'use client'
import {useEffect, useState} from "react";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";
import {Loader2} from "lucide-react";
import {useSummariseStore} from "@/store/useSummariseStore";
import {useRouter} from "next/navigation";

export default function Home() {
  const [url, setUrl] = useState("");
  const router = useRouter();
  const {createdSummarise, loading, postCreate, clear} = useSummariseStore()

  useEffect(() => {
    if (createdSummarise) {
      router.push('summarise');
    }
  }, [createdSummarise, router])

  useEffect(() => {
    return () => clear()
  }, [])

  return (
    <div className="flex min-h-[calc(100dvh-8rem)] w-full items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        <div className="relative">
          <Card
            aria-busy={loading}
            className={`transition-opacity ${
              loading ? "pointer-events-none opacity-60" : ""
            }`}
          >
            <CardHeader>
              <CardTitle>Create a summary</CardTitle>
              <CardDescription>
                Paste URL link to a video (e.g. YouTube).
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                className="flex flex-col gap-4 sm:flex-row"
                onSubmit={async (event) => {
                  event.preventDefault();
                  if (!url.trim() || loading) {
                    return;
                  }
                  await postCreate(url);
                }}
              >
                <Input
                  value={url}
                  onChange={(event) => setUrl(event.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="h-10 flex-1"
                  aria-label="Video URL"
                  disabled={loading}
                  required
                />
                <Button
                  type="submit"
                  className="h-10 sm:w-auto"
                  disabled={!url.trim() || loading}
                >
                  {loading ? "Processing" : "Summarise"}
                </Button>
              </form>
            </CardContent>
          </Card>
          {loading ? (
            <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-background/70 backdrop-blur">
              <Loader2
                className="size-10 animate-spin text-primary"
                aria-hidden
              />
              <span className="sr-only">Loading…</span>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
