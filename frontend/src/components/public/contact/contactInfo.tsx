import type { ReactNode } from "react";
import { LuMail, LuMapPin, LuPhone } from "react-icons/lu";

type Card = {
  icon: ReactNode;
  title: string;
  lines: { text: string; href?: string }[];
};

const cards: Card[] = [
  {
    icon: <LuMapPin />,
    title: "FLAGSHIP BOUTIQUE",
    lines: [
      { text: "254 W 27th St, New York, NY 10011" },
      { text: "(212) 123-4567", href: "tel:+12121234567" },
    ],
  },
  {
    icon: <LuMapPin />,
    title: "SECOND BOUTIQUE",
    lines: [
      { text: "341 W 11th St, New York, NY 10022" },
      { text: "(212) 123-4567", href: "tel:+12121234567" },
    ],
  },
  {
    icon: <LuMail />,
    title: "ONLINE SUPPORT",
    lines: [
      { text: "support@luxeparfum.com", href: "mailto:support@luxeparfum.com" },
      { text: "+1 233 456 777", href: "tel:+1233456777" },
    ],
  },
];

export default function ContactInfo() {
  return (
    <section className="bg-black text-white px-4 sm:px-8 lg:px-16 pb-16 lg:pb-24">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <div
            key={c.title}
            className="group flex items-start gap-4 border border-[#EFBF04]/40 bg-white/[0.03] p-5 transition hover:border-[#EFBF04] hover:bg-white/[0.06] sm:p-6"
          >
            <div className="grid size-12 shrink-0 place-items-center rounded-full border border-[#EFBF04] text-2xl text-[#EFBF04] transition group-hover:bg-[#EFBF04] group-hover:text-black">
              {c.icon}
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-bold text-[#EFBF04] sm:text-lg">{c.title}</h2>
              <ul className="mt-2 space-y-1 text-white/80">
                {c.lines.map((l) => (
                  <li key={l.text} className="break-words">
                    {l.href ? (
                      <a href={l.href} className="inline-flex items-center gap-2 hover:text-[#EFBF04] transition">
                        {l.href.startsWith("tel:") && <LuPhone className="shrink-0 text-[#EFBF04]" aria-hidden="true" />}
                        {l.text}
                      </a>
                    ) : (
                      l.text
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
