import { THEME_SCRIPT } from "@/app/_lib/constants";

function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />;
}

export default ThemeScript;
