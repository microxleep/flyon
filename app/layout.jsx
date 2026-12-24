import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/plus-jakarta-sans/wght-italic.css";
import "./globals.css";
import PageScrollbar from "./page-scrollbar";

export const metadata = {
  title: "FlyOn — Creative Design Studio",
  description: "Explore FlyOn’s brand identities, packaging, websites and motion design."
};
export default function Layout({children}){
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html: `
          (() => {
            let theme;
            try {
              theme = localStorage.getItem("flyon-theme") ?? localStorage.getItem("playon-theme");
            } catch {}
            if (theme !== "light" && theme !== "dark") {
              theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
            }
            document.documentElement.dataset.theme = theme;
          })();
        `}} />
      </head>
      <body>{children}<PageScrollbar/></body>
    </html>
  );
}
