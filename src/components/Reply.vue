<script setup lang="ts">
import { computed } from "vue";
import { useChatStore } from "../lib/chat";
import type { Reply } from "../lib/getReply";

const props = defineProps<{
  reply: Reply;
}>();

const chatStore = useChatStore();

const post = computed(() => chatStore.messagesByID[props.reply.id]);
const username = computed(
  () => post.value?.from.name ?? props.reply.fallbackUsername,
);
const content = computed(
  () => post.value?.content ?? props.reply.fallbackContent,
);
</script>

<template>
  <button class="line-clamp-1 cursor-pointer italic opacity-40">
    → @{{ username }} {{ content }}
  </button>
</template>
