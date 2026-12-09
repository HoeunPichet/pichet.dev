import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  {
    ignores: [
      ".next/**",
      "out/**",
      "node_modules/**",
      "playwright-report/**",
      "test-results/**",
      "next-env.d.ts",
    ],
  },
  {
    rules: {
      "react/no-danger": "error",
    },
  },
  {
    // Reviewed exceptions: escaped JSON-LD and the constant pre-paint boot script.
    files: ["components/ui/json-ld.tsx", "app/layout.tsx"],
    rules: { "react/no-danger": "off" },
  },
];

export default config;
