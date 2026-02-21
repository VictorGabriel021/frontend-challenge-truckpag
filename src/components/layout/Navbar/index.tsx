import { ThemeToggle } from "../ThemeToggle";
import { LanguageSwitcher } from "../LanguageSwitcher";

import { NavCustom } from "./styles";

export function Navbar() {
  return (
    <NavCustom>
      <h1>TruckPag</h1>

      <div>
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
    </NavCustom>
  );
}
