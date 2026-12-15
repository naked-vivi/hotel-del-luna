"use client";

import { useState } from "react";
import { cn } from "cn";
import MoonRating from "@/app/_components/moon-rating";
import CarouselButton from "@/app/_components/landing/carousel-button";
import { EYEBROW_CLASS, LABEL_CLASS, LANDING_SECTION_IDS, SECTION_ANCHOR_CLASS, SECTION_CONTAINER_CLASS } from "@/app/_lib/constants";
import { getInitials } from "@/app/_lib/helpers";

function GuestNotes({ notes }: GuestNotesProps) {
  const [index, setIndex] = useState(0);
  const note = notes[index];

  function move(step: number) {
    setIndex((current) => (current + step + notes.length) % notes.length);
  }

  return (
    <section id={LANDING_SECTION_IDS.guestBook} aria-label="From the guest book" className={cn(SECTION_CONTAINER_CLASS, SECTION_ANCHOR_CLASS, "border-t border-border py-24 sm:py-32")}>
      <p className={cn(EYEBROW_CLASS, "mb-12 text-center")}>From the guest book</p>

      <div className="flex items-center gap-6 sm:gap-10">
        <div className="hidden sm:block">
          <CarouselButton direction="previous" label="Previous note" onClick={() => move(-1)} />
        </div>

        <figure key={`${note.name}-${index}`} className="flex-1 text-center animate-in fade-in duration-700">
          <MoonRating rating={note.rating} className="mb-8 justify-center [&_svg]:size-4" />
          <blockquote className="mx-auto max-w-3xl text-2xl leading-snug font-extralight text-balance text-foreground sm:text-4xl">
            &ldquo;{note.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-10 flex flex-col items-center gap-3">
            <span className="flex size-11 items-center justify-center border border-gold/40 pt-0.5 text-[11px] font-semibold tracking-[0.14em] text-gold">
              {getInitials(note.name)}
            </span>
            <span className="text-[15px] text-foreground">{note.name}</span>
            <span className={LABEL_CLASS}>{note.city}</span>
          </figcaption>
        </figure>

        <div className="hidden sm:block">
          <CarouselButton direction="next" label="Next note" onClick={() => move(1)} />
        </div>
      </div>

      <div className="mt-12 flex justify-center gap-1">
        {notes.map((item, itemIndex) => (
          <button
            key={`${item.name}-${itemIndex}`}
            type="button"
            aria-label={`Show the note from ${item.name}`}
            aria-current={itemIndex === index}
            onClick={() => setIndex(itemIndex)}
            className="flex size-6 items-center justify-center focus-visible:outline-1 focus-visible:outline-ring"
          >
            <span className={cn("size-1.5 transition-colors", itemIndex === index ? "bg-gold" : "bg-border hover:bg-muted-foreground")} />
          </button>
        ))}
      </div>
    </section>
  );
}

export default GuestNotes;
