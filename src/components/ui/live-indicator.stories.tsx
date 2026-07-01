import type { Meta, StoryObj } from "@storybook/react";
import { LiveIndicator } from "./live-indicator";

const meta: Meta = {
  title: "UI/LiveIndicator",
  component: LiveIndicator,
  tags: ["autodocs"],
  argTypes: {
    connected: { control: "boolean" },
  },
};

export default meta;

export const Live: StoryObj<typeof LiveIndicator> = {
  args: {
    connected: true,
  },
};

export const Offline: StoryObj<typeof LiveIndicator> = {
  args: {
    connected: false,
  },
};
