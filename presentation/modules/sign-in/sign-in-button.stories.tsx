import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SignInButton } from "./sign-in-button";

const meta: Meta<typeof SignInButton> = {
  title: "Shared/UI/Components/SignInButton",
  component: SignInButton,

  args: {
    children: "Entrar",
    isLoading: false,
    disabled: false,
  },

  argTypes: {
    isLoading: {
      control: "boolean",
      description: "Exibe o spinner e desabilita o botão",
    },
    children: {
      control: "text",
      description: "Conteúdo do botão",
    },
    disabled: {
      control: "boolean",
      description: "Desabilita o botão manualmente",
    },
    onClick: {
      action: "clicked",
    },
  },
};

export default meta;

type Story = StoryObj<typeof SignInButton>;

export const Default: Story = {};

export const Loading: Story = {
  args: {
    isLoading: true,
    
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};
