import type { Meta, StoryObj } from "@storybook/react-vite";
import Minolith from "../../base/Minolith";
import UnorderedList from "./UnorderedList";
import UnorderedListItem from "../UnorderedListItem";

const meta = {
  title: "Components/UnorderedList",
  component: UnorderedList,
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof UnorderedList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {
  args: {},
  render: (props) => (
    <Minolith>
      <UnorderedList {...props}>
        <UnorderedListItem>{"First"}</UnorderedListItem>
        <UnorderedListItem>{"Second"}</UnorderedListItem>
      </UnorderedList>
    </Minolith>
  ),
};
