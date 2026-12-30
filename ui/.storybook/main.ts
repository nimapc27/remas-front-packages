import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { fDateTime } from "@remas/utils";
import type { StorybookConfig } from "@storybook/react-vite";

interface PackageMeta {
  version?: string;
  figma?: {
    version?: string;
    lastUpdated?: string;
  };
}

function readPackageMeta(relativeToMain: string): PackageMeta {
  try {
    const raw = readFileSync(
      fileURLToPath(new URL(relativeToMain, import.meta.url)),
      "utf8"
    );
    return JSON.parse(raw) as PackageMeta;
  } catch {
    return {};
  }
}

function readGitValue(format: string, fallback: string): string {
  try {
    return execSync(`git log -1 --format=${format}`, {
      cwd: fileURLToPath(new URL("../../..", import.meta.url)),
      encoding: "utf8",
    }).trim();
  } catch {
    return fallback;
  }
}

const config: StorybookConfig = {
  stories: [
    "../src/**/*.stories.@(ts|tsx)",
    "../../form/src/**/*.stories.@(ts|tsx)",
  ],
  staticDirs: [{ from: "../../../public/fonts", to: "/fonts" }],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  viteFinal: (viteConfig) => {
    const uiMeta = readPackageMeta("../package.json");
    const formMeta = readPackageMeta("../../form/package.json");
    const figmaLastUpdated = uiMeta.figma?.lastUpdated;

    return {
      ...viteConfig,
      define: {
        ...viteConfig.define,
        __STORYBOOK_META__: JSON.stringify({
          uiVersion: uiMeta.version ?? "0.0.0",
          formVersion: formMeta.version ?? "0.0.0",
          figmaVersion: uiMeta.figma?.version ?? "0.0.0",
          figmaLastUpdated: figmaLastUpdated
            ? fDateTime(figmaLastUpdated)
            : "unknown",
          lastEditDate: fDateTime(readGitValue("%cI", "") || new Date()),
          lastCommitHash: readGitValue("%h", "unknown"),
        }),
      },
    };
  },
  core: {
    disableTelemetry: true,
  },
};

export default config;
