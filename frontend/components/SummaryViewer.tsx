"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";
import { streamSummary } from "../services/sse";

export default function SummaryViewer({
  taskId,
}: {
  taskId: string;
}) {
  const [summary, setSummary] = useState("");

  useEffect(() => {
    const disconnect = streamSummary(taskId, (chunk) => {
      setSummary((prev) => prev + chunk);
    });

    return disconnect;
  }, [taskId]);

  return (
    <ReactMarkdown rehypePlugins={[rehypeSanitize]}>
      {summary}
    </ReactMarkdown>
  );
}