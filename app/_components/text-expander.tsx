"use client";

import { useState } from "react";
import { truncateWords } from "@/app/_lib/helpers";

const WORD_LIMIT = 40;

function TextExpander({ children }: TextExpanderProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isLong = children.split(" ").length > WORD_LIMIT;
  const displayText = isExpanded || !isLong ? children : truncateWords(children, WORD_LIMIT);

  return (
    <span>
      {displayText}{" "}
      {isLong && (
        <button
          type="button"
          aria-expanded={isExpanded}
          className="ml-1 border-b border-current pb-0.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-gold transition-opacity hover:opacity-80"
          onClick={() => setIsExpanded((value) => !value)}
        >
          {isExpanded ? "Show less" : "Show more"}
        </button>
      )}
    </span>
  );
}

export default TextExpander;
