import type { Meta, StoryObj } from "@storybook/react-vite";
import Minolith from "../../base/Minolith";
import OrderedList from "./OrderedList";
import OrderedListItem from "../OrderedListItem";

const meta = {
  title: "Components/OrderedList",
  component: OrderedList,
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof OrderedList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {
  args: {},
  render: (props) => (
    <Minolith>
      <OrderedList {...props}>
        <OrderedListItem>{"First"}</OrderedListItem>
        <OrderedListItem>{"Second"}</OrderedListItem>
      </OrderedList>
    </Minolith>
  ),
};
