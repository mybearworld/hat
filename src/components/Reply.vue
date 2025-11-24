<script setup lang="ts">
import { computed } from "vue";
import { useChatStore } from "../lib/chat";
import { useUIStore } from "../lib/ui";
import DOMPurify from "dompurify";
import type { Reply } from "../lib/getReply";

const props = defineProps<{
  reply: Reply;
}>();

const chatStore = useChatStore();
const uiStore = useUIStore();

const post = computed(() => chatStore.messagesByID[props.reply.id]);
const username = computed(
  () => post.value?.from.name ?? props.reply.fallbackUsername,
);
const rawContent = computed(
  () => post.value?.content ?? props.reply.fallbackContent,
);
const content = computed(() =>
  DOMPurify.sanitize(rawContent.value, { ALLOWED_TAGS: [] }),
);

const click = () => {
  uiStore.highlighted = props.reply.id;
};
</script>

<template>
  <button
    class="line-clamp-1 cursor-pointer text-left italic opacity-40"
    @click="click"
  >
    → @{{ username }} <span v-html="content" />
  </button>
</template>
