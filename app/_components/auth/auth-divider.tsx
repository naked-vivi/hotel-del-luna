import { LABEL_CLASS } from "@/app/_lib/constants";

function AuthDivider() {
  return (
    <div className="flex items-center gap-4" aria-hidden="true">
      <span className="h-px flex-1 bg-border" />
      <span className={LABEL_CLASS}>or</span>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

export default AuthDivider;
