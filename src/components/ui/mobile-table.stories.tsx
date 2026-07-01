import type { Meta, StoryObj } from "@storybook/react";
import { MobileTable } from "./mobile-table";

const meta: Meta = {
  title: "UI/MobileTable",
  component: MobileTable,
  tags: ["autodocs"],
};

export default meta;

const columns = ["Контрагент", "Выручка", "Маржа %"];

const rows = [
  { "Контрагент": "ООО Альфа", "Выручка": "1 250 000 ₽", "Маржа %": "32.5%" },
  { "Контрагент": "ИП Бета", "Выручка": "840 000 ₽", "Маржа %": "18.2%" },
  { "Контрагент": "ООО Гамма", "Выручка": "320 000 ₽", "Маржа %": "24.0%" },
];

export const Default: StoryObj<typeof MobileTable> = {
  args: {
    columns,
    rows,
  },
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
  },
};

export const Empty: StoryObj<typeof MobileTable> = {
  args: {
    columns,
    rows: [],
  },
};
