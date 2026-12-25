import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Landmark,
  ChartNoAxesCombined,
  Building2,
  Wallet,
  SlidersHorizontal,
  ChartColumn,
  Activity,
  ShieldCheck,
  Check,
  ArrowRight,
  ArrowLeft,
  GraduationCap,
  CalendarDays,
  Gamepad2,
  BookOpen,
  House,
  ChevronDown,
  Users,
  Scale,
  BriefcaseBusiness,
  RotateCcw,
  Calculator,
} from "lucide-react";
import City from "./City";
import { topics, lessons, cards, advisers } from "./course";
import { start, resolve, next, calculate } from "./engine";
import "./style.css";

const icons = [
  Landmark,
  ChartNoAxesCombined,
  Building2,
  Wallet,
  SlidersHorizontal,
  ChartColumn,
  Activity,
  ShieldCheck,
];
const stats = [
  "ВВП (GDP)|GDP",
  "Стабильность цен|Price stability",
  "Занятость|Employment",
  "Госбюджет|State budget",
];
const crises = [
  "Рецессия (Recession) — выпуск сократился до критического уровня.|Recession — output fell to a critical level.",
  "Гиперинфляция (Hyperinflation) — цены вышли из-под контроля.|Hyperinflation — prices spiralled out of control.",
  "Массовая безработица (Mass unemployment) — слишком много рабочих мест потеряно.|Mass unemployment — too many jobs were lost.",
  "Дефолт (Budget default) — средств для платежей не осталось.|Budget default — the state can no longer meet payments.",
];
function Finance({ t }) {
  const [fields, set] = useState(["100000", "12", "12"]);
  const [p, r, n] = fields.map(Number);
  const valid =
    fields.every((v) => v.trim()) &&
    p > 0 &&
    r >= 0 &&
    n > 0 &&
    Number.isInteger(n);
  const results = calculate(p, r, n);
  const ok = valid && results.every(Number.isFinite);
  return (
    <div className="calc">
      <h3>
        <Calculator /> {t("Депозит и кредит|Deposit and loan")}
      </h3>
      <div className="grid sm:grid-cols-3 gap-3 my-4">
        {[
          "Сумма, ₸|Principal, ₸",
          "Годовая ставка, %|Annual rate, %",
          "Срок, мес.|Months",
        ].map((s, i) => (
          <label key={s}>
            {t(s)}
            <input
              type="number"
              min={i === 2 ? 1 : 0}
              step={i === 2 ? 1 : "any"}
              value={fields[i]}
              onChange={(e) =>
                set(fields.map((v, k) => (k === i ? e.target.value : v)))
              }
            />
          </label>
        ))}
      </div>
      <div aria-live="polite">
        {ok
          ? results.map((v, i) => (
              <div key={i}>
                {t(
                  i
                    ? "Платёж в месяц|Monthly payment"
                    : "Доход по вкладу|Deposit interest",
                )}{" "}
                <b>
                  {v.toLocaleString(document.documentElement.lang, {
                    maximumFractionDigits: 2,
                  })}{" "}
                  ₸
                </b>
              </div>
            ))
          : t(
              "Проверьте сумму, неотрицательную ставку и целое число месяцев.|Check principal, non-negative rate and whole months.",
            )}
      </div>
      <p>
        {t(
          "P — сумма, i — ставка в % / 1200, n — месяцы. Ежемесячная капитализация, без налогов и комиссий.|P is principal, i is annual percent / 1200, n is months. Monthly compounding, no tax or fees.",
        )}
      </p>
      <small>
        {t("Доход|Interest")} = P × ((1+i)ⁿ − 1)
        <br />
        {t("Платёж|Payment")} = P × i / (1 − (1+i)⁻ⁿ) · i = 0 → P/n
      </small>
    </div>
  );
}
function App() {
  const [en, language] = useState(false),
    [page, show] = useState(0),
    [open, expand] = useState(-1);
  const [g, set] = useState(start),
    [hover, preview] = useState(null);
  const touch = useRef();
  const t = (s) => s.split("|")[+en];
  const id = g.deck[g.turn],
    topic = id >> 1,
    c = cards[id],
    correct = g.sides[g.turn];
  const failed = g.values.includes(0),
    score = g.history.filter((h) => h.good).length;
  const last = g.history.at(-1);
  function go(i) {
    show(i);
    preview(null);
    window.scrollTo(0, 0);
  }
  function choose(i) {
    preview(null);
    set((old) => resolve(old, c, i));
    window.scrollTo(0, 0);
  }
  useEffect(() => {
    function key(e) {
      if (
        page === 1 &&
        !g.done &&
        !g.delta &&
        !e.repeat &&
        ["ArrowLeft", "ArrowRight"].includes(e.key)
      ) {
        e.preventDefault();
        choose(+(e.key === "ArrowRight"));
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  function guide(i) {
    expand(i);
    go(2);
  }
  const Adviser = [
    Landmark,
    Building2,
    ChartNoAxesCombined,
    Users,
    Wallet,
    BriefcaseBusiness,
  ][c[1]];
  const review = g.delta && (
    <div className="review">
      <h3 className={last.good ? "text-teal-700" : "text-orange-700"}>
        {t(
          last.good
            ? "Верно|Correct"
            : "Ошибка. Верный ответ|Incorrect. Correct answer",
        )}{" "}
        · {t(c[3])}
      </h3>
      <div className="flex flex-wrap gap-2 my-3">
        {g.delta.map(
          (d, i) =>
            d !== 0 && (
              <strong key={i} className={d > 0 ? "plus" : "minus"}>
                {t(stats[i])} {d > 0 ? "+" : ""}
                {d}
              </strong>
            ),
        )}
      </div>
      {t(c[5])}
    </div>
  );
  return (
    <>
      <header>
        <div className="wrap flex items-center justify-between">
          <button className="brand" onClick={() => go(0)}>
            <span>
              <Landmark size={23} />
            </span>
            MacroMinister
          </button>
          <nav>
            {["Главная|Home", "Игра|Play", "Справочник|Study Guide"].map(
              (s, i) => {
                const Icon = [House, Gamepad2, BookOpen][i];
                return (
                  <button
                    key={i}
                    className={page === i ? "active" : ""}
                    onClick={() => go(i)}
                  >
                    <Icon size={18} />
                    {t(s)}
                  </button>
                );
              },
            )}
          </nav>
          <div className="lang">
            {["RU", "EN"].map((s, i) => (
              <button
                key={s}
                aria-pressed={+en === i}
                onClick={() => {
                  language(!!i);
                  document.documentElement.lang = s.toLowerCase();
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </header>
      <main className="wrap">
        {page === 0 && (
          <>
            <section className="hero">
              <City />
              <div className="relative">
                <div className="badge">
                  <GraduationCap size={18} />
                  {t("Экономика • 12 класс|Economics • Grade 12")}
                </div>
                <h1>
                  Macro<span>Minister</span>
                </h1>
                <p>
                  {t(
                    "Станьте министром экономики Казахстана на один год. Принимайте решения и удерживайте баланс между ростом ВВП (GDP), ценами, занятостью и бюджетом.|Step into the role of Kazakhstan’s economy minister for one year. Make decisions and balance GDP growth, prices, employment and the budget.",
                  )}
                </p>
                <div className="flex flex-wrap items-center gap-6">
                  <button className="primary" onClick={() => go(1)}>
                    {t(
                      g.history.length
                        ? g.done
                          ? "Итоги игры|View report"
                          : "Продолжить|Continue"
                        : "Начать игру|Start Game",
                    )}
                    <ArrowRight size={21} />
                  </button>
                  <small className="flex gap-2 items-center">
                    <CalendarDays size={17} />
                    {t("12 месяцев · 12 ходов|12 months · 12 turns")}
                  </small>
                </div>
              </div>
            </section>
            <div className="heading">
              <h2>{t("Темы игры|Game topics")}</h2>
              <button onClick={() => guide(0)}>
                {t("Открыть справочник|Open study guide")}{" "}
                <ArrowRight size={17} />
              </button>
            </div>
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {topics.map((s, i) => {
                const Icon = icons[i];
                return (
                  <button
                    className={"tile tone" + i}
                    key={i}
                    onClick={() => guide(i)}
                  >
                    <span>
                      <Icon size={24} />
                    </span>
                    <b>{t(s)}</b>
                    <Check size={15} />
                  </button>
                );
              })}
            </section>
          </>
        )}
        <section hidden={page !== 2} className="narrow">
          <h2>{t("Справочник|Study Guide")}</h2>
          <button className="link my-4" onClick={() => expand(1)}>
            <Calculator size={18} />
            {t("Калькулятор депозита и кредита|Deposit and loan calculator")}
          </button>
          {topics.map((s, i) => {
            const Icon = icons[i];
            return (
              <article key={i}>
                <button
                  className="accordion"
                  aria-expanded={open === i}
                  onClick={() => expand(open === i ? -1 : i)}
                >
                  <Icon />
                  {t(s)}
                  <ChevronDown className={open === i ? "rotate-180" : ""} />
                </button>
                <div hidden={i !== open} className="notes">
                  {lessons[i].map((l) => {
                    const a = l.split("|");
                    return (
                      <div key={l}>
                        <h3>{a[+en]}</h3>
                        <p>{a[2 + Number(en)]}</p>
                      </div>
                    );
                  })}
                  {i === 1 && <Finance t={t} />}
                </div>
              </article>
            );
          })}
        </section>
        {page === 1 && (
          <section className="game">
            <div className="heading">
              <h2>
                {g.done
                  ? t(
                      failed
                        ? "Отставка|Resignation"
                        : "Итоги года|Annual report",
                    )
                  : t("Кабинет министра|Minister’s office")}
              </h2>
              <b>
                {t("Месяц|Month")} {g.turn + 1} / 12
              </b>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {stats.map((s, i) => {
                const Icon = [ChartNoAxesCombined, Scale, Users, Wallet][i];
                return (
                  <article className={"stat tone" + i} key={i}>
                    <div>
                      <Icon size={18} />
                      {t(s)}
                      <b>{g.values[i]}</b>
                    </div>
                    {hover !== null &&
                      !g.delta &&
                      !!c[hover === correct ? 6 : 7][i] && <i />}
                    <div className="bar">
                      <span style={{ width: g.values[i] + "%" }} />
                    </div>
                  </article>
                );
              })}
            </div>
            <article
              className="question"
              onTouchStart={(e) => (touch.current = e.touches[0])}
              onTouchEnd={(e) => {
                const a = touch.current,
                  b = e.changedTouches[0];
                if (
                  a &&
                  !g.done &&
                  !g.delta &&
                  Math.abs(b.clientX - a.clientX) >
                    Math.max(55, Math.abs(b.clientY - a.clientY))
                )
                  choose(+(b.clientX > a.clientX));
              }}
            >
              {g.done ? (
                <>
                  <h2>
                    {failed
                      ? t(crises[g.values.indexOf(0)])
                      : t("Оценка|Grade") +
                        " " +
                        (score >= 11
                          ? "S"
                          : score >= 9
                            ? "A"
                            : score >= 7
                              ? "B"
                              : "C")}
                  </h2>
                  <p>
                    {t("Верных решений|Correct decisions")} · {score} /{" "}
                    {g.history.length}
                  </p>
                  {failed && review}
                  <h3>{t("Отработанные темы|Topics practised")}</h3>
                  {topics.map((s, i) => {
                    const a = g.history.filter((h) => h.topic === i),
                      n = a.filter((h) => h.good).length;
                    return (
                      <button className="row" key={i} onClick={() => guide(i)}>
                        {t(s)}
                        <b
                          className={
                            a.length === n ? "text-teal-700" : "text-orange-700"
                          }
                        >
                          {!a.length
                            ? "—"
                            : (n === a.length
                                ? "✓ "
                                : t("Повторить |Review ")) +
                              n +
                              "/" +
                              a.length}
                        </b>
                      </button>
                    );
                  })}
                  <button
                    className="primary mt-5"
                    onClick={() => {
                      set(start());
                      go(1);
                    }}
                  >
                    <RotateCcw size={18} />
                    {t("Играть снова|Play again")}
                  </button>
                </>
              ) : (
                <>
                  <small>
                    {t(topics[topic])} •{" "}
                    {id === 1
                      ? t("НБК и коммерческие банки|NBK and commercial banks")
                      : id === 3
                        ? t("Биржа и ценные бумаги|Stock market and securities")
                        : t(lessons[topic][c[0]])}
                  </small>
                  <h3 className="mt-5">
                    <Adviser />
                    {t(advisers[c[1]])}
                  </h3>
                  <p>{t(c[2])}</p>
                  {g.delta ? (
                    <>
                      {review}
                      <button
                        className="primary mt-5"
                        onClick={() => {
                          set(next(g));
                          go(1);
                        }}
                      >
                        {t(
                          g.turn === 11
                            ? "Итоги года|Annual report"
                            : "Следующий месяц|Next Month",
                        )}
                        <ArrowRight size={19} />
                      </button>
                    </>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      {[0, 1].map((i) => (
                        <button
                          key={i}
                          className="choice"
                          onFocus={() => preview(i)}
                          onBlur={() => preview(null)}
                          onMouseEnter={() => preview(i)}
                          onMouseLeave={() => preview(null)}
                          onClick={() => choose(i)}
                        >
                          {!i && <ArrowLeft />}
                          {t(c[i === correct ? 3 : 4])}
                          {!!i && <ArrowRight />}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </article>
            <p className="hint">
              {t(
                "Баллы условные (0–100). Ноль по любой шкале означает кризис. Оценка зависит от числа верных решений.|Scores are illustrative (0–100). Zero on any scale triggers a crisis. Correct decisions determine your grade.",
              )}
            </p>
          </section>
        )}
      </main>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
