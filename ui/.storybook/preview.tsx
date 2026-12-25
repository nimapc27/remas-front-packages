import type { Preview } from "@storybook/react-vite";
import "../src/tokens.css";

declare const __STORYBOOK_META__: {
  uiVersion: string;
  formVersion: string;
  figmaVersion: string;
  figmaLastUpdated: string;
  lastEditDate: string;
  lastCommitHash: string;
};

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  decorators: [
    (Story) => (
      <div
        dir="rtl"
        lang="fa"
        style={{
          fontFamily: '"KalamehWeb", sans-serif',
          padding: 16,
        }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px 16px",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 12px",
            marginBottom: 16,
            borderRadius: 8,
            border: "1px solid var(--Border-Divider-Soft, #e5e7eb)",
            backgroundColor: "var(--Surface-Background-BG-1, #fafafa)",
            color: "var(--Text-Normal, #4a4a4a)",
            fontSize: 12,
          }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <span dir="ltr">@remas/ui v{__STORYBOOK_META__.uiVersion}</span>
            <span dir="ltr">@remas/form v{__STORYBOOK_META__.formVersion}</span>
            <span dir="ltr">Figma DS v{__STORYBOOK_META__.figmaVersion}</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <span>
              آخرین تغییر فیگما: {__STORYBOOK_META__.figmaLastUpdated}
            </span>
            <span>آخرین ویرایش: {__STORYBOOK_META__.lastEditDate}</span>
            <span>
              آخرین کامیت:{" "}
              <code dir="ltr">{__STORYBOOK_META__.lastCommitHash}</code>
            </span>
          </div>
        </div>
        <Story />
      </div>
    ),
  ],
};

export default preview;
