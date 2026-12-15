import { cn } from "cn";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/app/_components/ui/accordion";
import { faqItemsFor } from "@/app/_data/landing";
import { getSettings } from "@/app/_lib/data-service";
import { EYEBROW_CLASS, LANDING_SECTION_IDS, SECTION_ANCHOR_CLASS } from "@/app/_lib/constants";

async function Faq() {
  const items = faqItemsFor(await getSettings());

  return (
    <section
      id={LANDING_SECTION_IDS.faq}
      aria-labelledby="faq-title"
      className={cn(SECTION_ANCHOR_CLASS, "dark bg-background py-24 text-foreground sm:py-32")}
    >
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-8">
        <div className="mb-14 space-y-4 text-center">
          <p className={EYEBROW_CLASS}>Questions</p>
          <h2 id="faq-title" className="text-4xl leading-tight font-extralight sm:text-5xl">
            Before you arrive
          </h2>
          <p className="mx-auto max-w-[52ch] text-[15px] leading-relaxed text-foreground/70">
            The things guests ask the front desk most. For anything else, we are awake all night.
          </p>
        </div>

        <Accordion type="single" collapsible defaultValue={items[0]?.question} className="border-t border-foreground/15">
          {items.map(({ question, answer }) => (
            <AccordionItem key={question} value={question} className="border-foreground/15">
              <AccordionTrigger indicator="plus">{question}</AccordionTrigger>
              <AccordionContent className="text-foreground/70">{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export default Faq;
