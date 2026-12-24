var e=`import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Message, MessageList } from "@/components/ui/message";

const mi = <Avatar size="sm"><AvatarFallback>MI</AvatarFallback></Avatar>;

export default function MessageStates() {
  return (
    <div className="grid w-full max-w-md gap-6">
      <MessageList className="h-72" labels={{ list: "Harvest chat" }}>
        <Message name="Mi" avatar={mi} time="17:02">Forty sacks in the barn.</Message>
        <Message name="Mi" avatar={mi} grouped>The cart needs a new wheel.</Message>
        <Message from="me">I will bring one tomorrow.</Message>
        <Message from="me" grouped>Is the oak one still behind the mill?</Message>
        <Message name="Mi" avatar={mi} streaming />
      </MessageList>
      <MessageList className="h-32" labels={{ list: "New chat" }}>
        <p className="gz-hint m-auto text-center">No messages yet. Say hello to your neighbour.</p>
      </MessageList>
    </div>
  );
}
`;export{e as default};