import React from 'react';
import {getLastItem} from "@/service/summarise";

async function Page() {
  const latestSummary = await getLastItem();

  if (!latestSummary) {
    return (
      <div className="flex min-h-[calc(100dvh-8rem)] w-full items-center justify-center px-4 py-12">
        <p className="text-muted-foreground">
          No summary available. Please create one first.
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-8rem)] w-full items-center justify-center px-4 py-12">
      <div className="w-full max-w-3xl space-y-6">
        <p
          className="rounded-lg border border-dashed border-border/60 bg-muted/30 p-4 text-sm text-muted-foreground sm:text-base">
          <span className="font-semibold text-foreground">Processed URL:</span>
          <br/>
          {latestSummary.url}
        </p>
        <p
          className="rounded-lg border border-border/60 bg-background p-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {latestSummary.summary ||
            (latestSummary.status === "processing"
              ? "Processing..."
              : "No summary available")}
        </p>
      </div>
    </div>
  );
}

export default Page;
