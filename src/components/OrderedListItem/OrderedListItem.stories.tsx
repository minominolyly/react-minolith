import type { Meta, StoryObj } from "@storybook/react-vite";
import Minolith from "../../base/Minolith";
import OrderedList from "../OrderedList";
import OrderedListItem from "./OrderedListItem";

const meta = {
  title: "Components/OrderedListItem",
  component: OrderedListItem,
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof OrderedListItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {
  args: {},
  render: (props) => (
    <Minolith>
      <OrderedList>
        <OrderedListItem {...props}>{"Plain"}</OrderedListItem>
      </OrderedList>
    </Minolith>
  ),
};
