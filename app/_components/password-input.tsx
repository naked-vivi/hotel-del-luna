"use client";

import { useState } from "react";
import { cn } from "cn";
import { EyeClosedIcon, ViewIcon } from "@/app/_components/icons/icons";
import { Input } from "@/app/_components/ui/input";

function PasswordInput({ className, ...props }: React.ComponentProps<"input">) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative">
      <Input {...props} type={isVisible ? "text" : "password"} className={cn("pr-12", className)} />
      <button
        type="button"
        onClick={() => setIsVisible((visible) => !visible)}
        aria-label={isVisible ? "Hide password" : "Show password"}
        aria-pressed={isVisible}
        aria-controls={props.id}
        className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring"
      >
        {isVisible ? <EyeClosedIcon className="size-4.5" /> : <ViewIcon className="size-4.5" />}
      </button>
    </div>
  );
}

export default PasswordInput;
