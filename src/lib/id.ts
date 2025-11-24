import type { Message } from "./chat";

export const id = (message: Message) =>
  `@${message.from.name}@${message.time.valueOf()}`;
