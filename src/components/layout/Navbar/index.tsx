import { ThemeToggle } from "../ThemeToggle";
import { LanguageSwitcher } from "../LanguageSwitcher";

import { Container, HeaderCustom } from "./styles";

export function Navbar() {
  return (
    <HeaderCustom>
      <h1>TruckPag</h1>

      <Container>
        <LanguageSwitcher />
        <ThemeToggle />
      </Container>
    </HeaderCustom>
  );
}
