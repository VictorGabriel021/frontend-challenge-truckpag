import "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    colors: {
      primary: string;
      secondary: string;
      surface: string;
      background: string;
      border: string;
      text: string;
      textMuted: string;
      danger: string;
      warning: string;
      info: string;
    };
  }
}
