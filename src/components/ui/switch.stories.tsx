import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Switch } from "./switch";

const meta: Meta = {
  title: "UI/Switch",
  component: Switch,
  tags: ["autodocs"],
  argTypes: {
    checked: { control: "boolean" },
    label: { control: "text" },
  },
};

export default meta;

function SwitchWrapper(args: { label?: string; checked?: boolean }) {
  const [checked, setChecked] = useState(args.checked ?? false);
  return <Switch {...args} checked={checked} onChange={setChecked} />;
}

export const Default: StoryObj<typeof Switch> = {
  args: {
    checked: false,
    label: "Показывать уведомления",
  },
  render: (args) => <SwitchWrapper {...args} />,
};

export const Checked: StoryObj<typeof Switch> = {
  args: {
    checked: true,
    label: "Автообновление включено",
  },
  render: (args) => <SwitchWrapper {...args} />,
};

export const WithoutLabel: StoryObj<typeof Switch> = {
  args: {
    checked: false,
  },
  render: (args) => <SwitchWrapper {...args} />,
};
