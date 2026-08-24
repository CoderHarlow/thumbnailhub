"use client";

import Script from "next/script";

export function KofiWidget() {
  return (
    <Script
      src="https://storage.ko-fi.com/cdn/widget/Widget_2.js"
      strategy="lazyOnload"
      onLoad={() => {
        // @ts-ignore
        if (typeof window !== "undefined" && window.kofiwidget2) {
          // @ts-ignore
          window.kofiwidget2.init(
            "Support me on Ko-fi",
            "#72a4f2",
            "T3V223446A"
          );
          // @ts-ignore
          window.kofiwidget2.draw();
        }
      }}
    />
  );
}