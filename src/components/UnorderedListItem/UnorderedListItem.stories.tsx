import type { Meta, StoryObj } from "@storybook/react-vite";
import Minolith from "../../base/Minolith";
import UnorderedList from "../UnorderedList";
import UnorderedListItem from "./UnorderedListItem";

const meta = {
  title: "Components/UnorderedListItem",
  component: UnorderedListItem,
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof UnorderedListItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {
  args: {},
  render: (props) => (
    <Minolith>
      <UnorderedList>
        <UnorderedListItem {...props}>{"Plain"}</UnorderedListItem>
      </UnorderedList>
    </Minolith>
  ),
};
