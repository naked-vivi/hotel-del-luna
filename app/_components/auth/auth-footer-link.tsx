import Link from "next/link";

function AuthFooterLink({ question, href, label }: AuthFooterLinkProps) {
  return (
    <p className="border-t border-border pt-6 text-center text-sm text-muted-foreground">
      {question}{" "}
      <Link href={href} className="text-foreground underline-offset-4 transition-colors hover:text-gold hover:underline">
        {label}
      </Link>
    </p>
  );
}

export default AuthFooterLink;
