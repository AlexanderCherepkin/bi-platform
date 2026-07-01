import type { Meta, StoryObj } from "@storybook/react";
import { ResponsiveTable } from "./table";

const meta: Meta = {
  title: "UI/Table",
  component: ResponsiveTable,
  tags: ["autodocs"],
};

export default meta;

const columns = [
  { key: "name", label: "Контрагент" },
  { key: "revenue", label: "Выручка", align: "right" as const },
  { key: "margin", label: "Маржа %", align: "right" as const },
];

const rows = [
  { name: "ООО Альфа", revenue: 1250000, margin: 32.5 },
  { name: "ИП Бета", revenue: 840000, margin: 18.2 },
  { name: "ООО Гамма", revenue: 320000, margin: 24.0 },
];

export const Default: StoryObj<typeof ResponsiveTable> = {
  args: {
    columns,
    rows,
  },
};

export const WithRender: StoryObj<typeof ResponsiveTable> = {
  args: {
    columns: [
      { key: "name", label: "Контрагент" },
      {
        key: "revenue",
        label: "Выручка",
        align: "right",
        render: (row: unknown) => (row as { revenue: number }).revenue.toLocaleString("ru-RU") + " ₽",
      },
      {
        key: "margin",
        label: "Маржа %",
        align: "right",
        render: (row: unknown) => `${(row as { margin: number }).margin}%`,
      },
    ],
    rows,
  },
};

export const Empty: StoryObj<typeof ResponsiveTable> = {
  args: {
    columns,
    rows: [],
  },
};
