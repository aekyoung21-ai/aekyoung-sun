import type { Metadata } from "next";
import { publications, books, presentations, reports } from "@/content/publications";
import { researchProjects } from "@/content/projects";

export const metadata: Metadata = {
  title: "논문·저서",
  description: "선애경 — 학술 논문·저서·학술대회 발표·정책리포트, 연구 프로젝트 목록",
};

export default function Publications() {
  return (
    <div className="space-y-14">
      <section>
        <p className="accent text-[12px] font-bold uppercase tracking-[0.3em]">
          Publications
        </p>
        <h1 className="serif mt-3 text-[40px] font-black tracking-tight">
          논문 · 저서
        </h1>

        <ul className="mt-8 border-t-2 rule">
          {publications.map((p) => (
            <li
              key={p.title}
              className="grid grid-cols-1 gap-x-8 gap-y-1 border-b hairline py-5 sm:grid-cols-[64px_minmax(0,1fr)_92px]"
            >
              <span className="serif text-[17px] font-bold tabular-nums">
                {p.year}
              </span>
              <p className="text-[15px] leading-7">
                {p.authors}. ({p.year}). <b>{p.title}</b>.{" "}
                <em className="font-medium">{p.journal}</em>
                {p.volume ? `, ${p.volume}` : ""}
                {p.pages ? `, ${p.pages}` : ""}.
              </p>
              <span className="flex flex-wrap items-center gap-1.5 justify-self-start sm:flex-col sm:items-end sm:justify-self-end">
                <span className="accent accent-bg rounded-full px-2.5 py-0.5 text-[11.5px] font-bold">
                  {p.role}
                </span>
                {p.upcoming && (
                  <span className="accent-fill rounded-full px-2.5 py-0.5 text-[11px] font-bold">
                    게재 예정
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t-2 rule pt-6">
        <h2 className="serif text-[24px] font-bold tracking-tight">저서</h2>
        <ul className="mt-4">
          {books.map((b) => (
            <li
              key={b.title}
              className="grid grid-cols-1 gap-x-8 gap-y-1 border-b hairline py-5 sm:grid-cols-[64px_minmax(0,1fr)_92px]"
            >
              <span className="serif text-[17px] font-bold tabular-nums">
                {b.year}
              </span>
              <p className="text-[15px] leading-7">
                {b.authors}. ({b.year}). <b>{b.title}</b>. {b.publisher}.
              </p>
              <span className="justify-self-start sm:justify-self-end">
                <span className="accent accent-bg rounded-full px-2.5 py-0.5 text-[11.5px] font-bold">
                  {b.role}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t-2 rule pt-6">
        <h2 className="serif text-[24px] font-bold tracking-tight">학술대회 발표</h2>
        <ul className="mt-4">
          {presentations.map((c) => (
            <li
              key={c.title}
              className="grid grid-cols-1 gap-x-8 gap-y-1 border-b hairline py-5 sm:grid-cols-[64px_minmax(0,1fr)_92px]"
            >
              <span className="serif text-[17px] font-bold tabular-nums">
                {c.year}
              </span>
              <p className="text-[15px] leading-7">
                {c.authors}. ({c.date}). <b>{c.title}</b>. <i>{c.venue}</i>
                {c.pages ? `, ${c.pages}` : ""}.
              </p>
              <span className="justify-self-start sm:justify-self-end">
                <span className="accent accent-bg rounded-full px-2.5 py-0.5 text-[11.5px] font-bold">
                  {c.role}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t-2 rule pt-6">
        <h2 className="serif text-[24px] font-bold tracking-tight">정책리포트</h2>
        <ul className="mt-4">
          {reports.map((r) => (
            <li
              key={r.title}
              className="grid grid-cols-1 gap-x-8 gap-y-1 border-b hairline py-5 sm:grid-cols-[64px_minmax(0,1fr)_92px]"
            >
              <span className="serif text-[17px] font-bold tabular-nums">
                {r.year}
              </span>
              <p className="text-[15px] leading-7">
                {r.authors}. ({r.year}). <b>{r.title}</b>. {r.publisher}.
              </p>
              <span className="justify-self-start sm:justify-self-end">
                <span className="accent accent-bg rounded-full px-2.5 py-0.5 text-[11.5px] font-bold">
                  단독저자
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t-2 rule pt-6">
        <h2 className="serif text-[24px] font-bold tracking-tight">
          연구 프로젝트
        </h2>
        <ul className="mt-4">
          {researchProjects.map((pr) => (
            <li
              key={pr.title}
              className="grid grid-cols-1 items-baseline gap-x-6 gap-y-1 border-b hairline py-4 sm:grid-cols-[130px_minmax(0,1fr)_auto]"
            >
              <span className="muted text-[13.5px] tabular-nums">
                {pr.period}
              </span>
              <p className="text-[14.5px] font-semibold leading-6">
                {pr.title}
                <span className="whitespace-nowrap">
                  <span className="muted ml-2 font-normal">— {pr.role}</span>
                  {pr.upcoming && (
                    <span className="accent-fill ml-2 rounded-full px-2.5 py-0.5 align-middle text-[11px] font-bold">
                      예정
                    </span>
                  )}
                </span>
              </p>
              <span className="muted text-[13.5px] sm:justify-self-end">
                {pr.org}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
