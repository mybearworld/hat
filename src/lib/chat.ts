import { defineStore, acceptHMRUpdate } from "pinia";
import { z } from "zod/v4";
import { io, Socket } from "socket.io-client";
import { ref, computed } from "vue";
import { marked } from "marked";
import { id } from "./id";

marked.use({
  gfm: true,
  breaks: true,
  renderer: {
    br: (_token) => "<p>",
    paragraph(token) {
      return this.parser.parseInline(token.tokens) + "<p>";
    },
  },
  hooks: {
    postprocess(html) {
      if (html.endsWith("<p>")) {
        html = html.slice(0, -3);
      }
      return html;
    },
  },
});

const TOKEN_STORAGE = "hat:wasteofToken";

const AUTH_SCHEMA = z
  .object({ token: z.string() })
  .or(z.object({ error: z.string() }));
const MESSAGE_SCHEMA = z.object({
  content: z.string(),
  from: z.object({
    beta: z.boolean(),
    bio: z.string(),
    color: z.string(),
    history: z.object({
      joined: z.number().transform((s) => new Date(s)),
    }),
    id: z.string(),
    links: z.unknown().array(),
    name: z.string(),
    permissions: z.object({
      admin: z.boolean(),
      banned: z.boolean(),
    }),
    verified: z.boolean(),
  }),
  time: z.string().transform((s) => new Date(s)),
});
export type Message = z.infer<typeof MESSAGE_SCHEMA>;

export const useChatStore = defineStore("chat", () => {
  const socket = ref<Socket>();
  const messages = ref<Message[][]>([]);
  const messagesByID = ref<Record<string, Message>>({});

  const initSocket = (token: string) => {
    socket.value = io("https://api.wasteof.money", {
      auth: { token: token },
    });
    socket.value.on("message", (data) => {
      const message = MESSAGE_SCHEMA.parse(data);
      if (
        message.from.name === "chatter" &&
        messages.value[0]?.[0]?.from.name === "chatter"
      ) {
        messages.value[0].unshift(message);
      } else {
        messages.value.unshift([message]);
      }
      messagesByID.value[id(message)] = message;
    });
  };

  const storedToken = localStorage.getItem(TOKEN_STORAGE);
  if (storedToken) {
    initSocket(storedToken);
  }

  return {
    loggedIn: computed(() => socket.value !== undefined),
    messages,
    messagesByID,
    logIn: async (
      username: string,
      password: string,
    ): Promise<{ error: true; message: string } | { error: false }> => {
      let response;
      try {
        response = AUTH_SCHEMA.parse(
          await (
            await fetch("https://api.wasteof.money/session", {
              method: "POST",
              body: JSON.stringify({ username, password }),
              headers: { "Content-Type": "application/json" },
            })
          ).json(),
        );
      } catch (e) {
        return {
          error: true,
          message: e instanceof Error ? e.message : String(e),
        };
      }
      if ("error" in response) {
        return { error: true, message: response.error };
      }
      localStorage.setItem(TOKEN_STORAGE, response.token);
      initSocket(response.token);
      return { error: false };
    },
    logInWithToken: (token: string) => {
      initSocket(token);
      localStorage.setItem(TOKEN_STORAGE, token);
    },
    logOut: () => {
      socket.value?.disconnect();
      socket.value = undefined;
      localStorage.removeItem(TOKEN_STORAGE);
    },
    send: async (postContent: string, rawPrefix?: string) => {
      if (!socket.value) throw new Error("Not logged in");
      socket.value.emit("message", (rawPrefix ?? "") + marked(postContent));
    },
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useChatStore, import.meta.hot));
}
