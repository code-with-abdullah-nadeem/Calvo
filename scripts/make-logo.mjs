// Renders public/logo.png (512x512) from the brand mark, using next/og's renderer.
import { ImageResponse } from "next/og.js";
import { writeFile } from "node:fs/promises";
import React from "react";
const h = React.createElement;
const img = new ImageResponse(
  h("div", { style: { width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#07090b" } },
    h("svg", { viewBox: "0 0 100 100", width: 340, height: 340 },
      h("path", { d: "M52.4 0.058A50 50 0 1 0 99.806 45.6L79.473 45.6A29.8 29.8 0 1 1 52.4 20.297Z", fill: "#f4f3ee" }),
      h("rect", { x: 66.4, y: 1.4, width: 29.8, height: 29.8, fill: "#87b09e" }))),
  { width: 512, height: 512 });
await writeFile(new URL("../public/logo.png", import.meta.url), Buffer.from(await img.arrayBuffer()));
console.log("wrote public/logo.png");
