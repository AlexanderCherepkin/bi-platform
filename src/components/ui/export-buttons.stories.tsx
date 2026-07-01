import type { Meta, StoryObj } from "@storybook/react";
import { ExportButtons } from "./export-buttons";

const meta: Meta = {
  title: "UI/ExportButtons",
  component: ExportButtons,
  tags: ["autodocs"],
};

export default meta;

const sampleData = [
  { id: 1, name: "Отдел продаж", revenue: 1250000 },
  { id: 2, name: "Маркетинг", revenue: 840000 },
  { id: 3, name: "Поддержка", revenue: 320000 },
];

export const Default: StoryObj<typeof ExportButtons> = {
  args: {
    data: sampleData,
    filename: "report",
  },
};

export const Empty: StoryObj<typeof ExportButtons> = {
  args: {
    data: [],
    filename: "empty-report",
  },
};
