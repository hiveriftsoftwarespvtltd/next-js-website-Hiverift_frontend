import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { WebsiteFaqItem } from "@/app/data/websiteFaqs";

interface Props {
  faq: WebsiteFaqItem;
  linkClassName?: string;
}

export function FaqAnswerContent({
  faq,
  linkClassName = "font-semibold text-[#3452ff] hover:text-[#2440eb] underline decoration-[#3452ff]/35 underline-offset-4",
  relatedLinkClassName = "inline-flex items-center gap-1.5 text-xs font-bold text-[#3452ff] hover:text-[#2440eb] underline decoration-[#3452ff]/35 underline-offset-4",
}: Props & { relatedLinkClassName?: string }) {
  return (
    <div className="space-y-2.5">
      <p>
        {faq.answerSegments && faq.answerSegments.length > 0
          ? faq.answerSegments.map((seg, i) =>
              seg.href ? (
                seg.href.startsWith("tel:") || seg.href.startsWith("mailto:") ? (
                  <a key={i} href={seg.href} className={linkClassName}>
                    {seg.text}
                  </a>
                ) : (
                  <Link key={i} href={seg.href} className={linkClassName}>
                    {seg.text}
                  </Link>
                )
              ) : (
                <span key={i}>{seg.text}</span>
              )
            )
          : faq.answer}
      </p>

      {faq.relatedLink && (
        <div>
          <Link
            href={faq.relatedLink.href}
            className={relatedLinkClassName}
          >
            <span>{faq.relatedLink.label}</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      )}
    </div>
  );
}
