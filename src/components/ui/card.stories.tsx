import type { Meta, StoryObj } from "@storybook/react";
import { Card, CardHeader, CardTitle, CardContent } from "./card";

const meta: Meta = {
  title: "UI/Card",
  component: Card,
  tags: ["autodocs"],
};

export default meta;

export const Default: StoryObj = {
  render: () => (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Заголовок карточки</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600">Основное содержимое карточки.</p>
      </CardContent>
    </Card>
  ),
};

export const WithoutHeader: StoryObj = {
  render: () => (
    <Card className="max-w-sm p-4">
      <p className="text-gray-600">Карточка без заголовка.</p>
    </Card>
  ),
};
