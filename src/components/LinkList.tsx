"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/lib/links";

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 데이터를 받기 전에는 비어 있고, 화면에는 0회로 표시된다.
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    fetch("/api/clicks")
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: Record<string, number>) => setCounts(data))
      .catch(() => {});
  }, []);

  function handleClick(id: string) {
    // 화면에 바로 반영하고, 서버 응답이 오면 실제 값으로 맞춘다.
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true,
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { id: string; count: number }) =>
        setCounts((prev) => ({ ...prev, [data.id]: data.count })),
      )
      .catch(() => {});
  }

  return (
    <ul className="mt-8 flex w-full flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleClick(link.id)}
            className="relative block w-full rounded-xl border border-zinc-300 bg-white px-5 py-4 text-center font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800"
          >
            {link.title}
            <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-normal text-zinc-500 dark:text-zinc-400">
              {counts[link.id] ?? 0}회
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
