<script setup lang="ts">
import { defineProps } from "vue";
import MessageComponent from "./Message.vue";
import type { Message } from "../lib/chat";

const props = defineProps<{
  messages: Message[];
}>();
const emit = defineEmits<{
  (e: "reply", message: Message): void;
}>();
const onReply = (message: Message) => {
  emit("reply", message);
};
</script>

<template>
  <MessageComponent
    :message="props.messages[0]!"
    v-if="props.messages.length === 1"
    @reply="onReply"
  />
  <details v-else>
    <summary class="cursor-pointer">
      {{ props.messages.length }} similar messages
    </summary>
    <div class="flex items-stretch">
      <div class="mr-4 w-px bg-slate-800"></div>
      <div class="flex grow flex-col gap-2">
        <MessageComponent
          :message
          v-for="message in props.messages"
          @reply="onReply"
        />
      </div>
    </div>
  </details>
</template>
