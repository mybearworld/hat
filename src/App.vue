<script setup lang="ts">
import EnterMessage from "./components/EnterMessage.vue";
import Messages from "./components/Messages.vue";
import Login from "./components/Login.vue";
import { useChatStore, type Message } from "./lib/chat";
import { ref } from "vue";

const chatStore = useChatStore();

const reply = ref<Message>();
const replyEvent = (message: Message) => {
  reply.value = message;
};
const stopReplying = () => {
  reply.value = undefined;
};
</script>

<template>
  <div class="flex flex-col gap-2">
    <div class="flex flex-wrap justify-center gap-x-4">
      <h1 class="text-3xl font-bold">Hat</h1>
      <button
        class="cursor-pointer rounded-xl bg-slate-800 px-2 py-1"
        @click="chatStore.logOut()"
        v-if="chatStore.loggedIn"
      >
        Log out
      </button>
    </div>
    <template v-if="chatStore.loggedIn">
      <EnterMessage :reply="reply" @stop-replying="stopReplying" />
      <Messages
        :messages
        v-for="messages in chatStore.messages"
        @reply="replyEvent"
      />
    </template>
    <Login v-else />
  </div>
</template>
