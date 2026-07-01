import type { Meta, StoryObj } from "@storybook/react";
import { AlertBellIcon } from "./alert-bell";

const meta: Meta = {
  title: "UI/AlertBell",
  component: AlertBellIcon,
  tags: ["autodocs"],
  argTypes: {
    count: { control: { type: "number", min: 0, max: 20 } },
  },
  decorators: [
    (Story) => (
      <div className="bg-slate-900 p-4 inline-block">
        <Story />
      </div>
    ),
  ],
};

export default meta;

export const Zero: StoryObj<typeof AlertBellIcon> = {
  args: {
    count: 0,
  },
};

export const Single: StoryObj<typeof AlertBellIcon> = {
  args: {
    count: 1,
  },
};

export const Many: StoryObj<typeof AlertBellIcon> = {
  args: {
    count: 12,
  },
};
