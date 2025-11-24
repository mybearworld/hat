<script setup lang="ts">
import { ref, defineProps, computed, watch } from "vue";
import { useChatStore, type Message } from "../lib/chat";
import Reply from "./Reply.vue";
import DOMPurify from "dompurify";
import { getReply } from "../lib/getReply";
import { id } from "../lib/id";

const props = defineProps<{
  reply: Message | undefined;
}>();
const emit = defineEmits<{
  (e: "stopReplying"): void;
}>();

const input = ref<HTMLTextAreaElement>();
const chatStore = useChatStore();

watch(
  () => props.reply,
  () => input.value?.focus(),
);

const messageContent = ref("");
const text = (html: string) => DOMPurify.sanitize(html, { ALLOWED_TAGS: [] });
const limit = (text: string, length: number) =>
  text.length > length ? text.slice(0, length) + "…" : text;
const nonReplyPost = (html: string) => getReply(html)?.content ?? html;
const replyText = computed(() =>
  props.reply ?
    `<blockquote><p>💬 @${props.reply.from.name} <i>${limit(text(nonReplyPost(props.reply.content)), 40)}</i></p><script>${id(props.reply)}<\/script></blockquote>`
  : undefined,
);

const sendEvent = (e: SubmitEvent) => {
  e.preventDefault();
  send();
};
const send = () => {
  chatStore.send(messageContent.value, replyText.value);
  emit("stopReplying");
  messageContent.value = "";
  resize();
};

const resize = () => {
  requestAnimationFrame(() => {
    if (!input.value) return;
    input.value.style.minHeight = "auto";
    input.value.style.minHeight = input.value.scrollHeight - 8 + "px";
  });
};
const keydown = (e: KeyboardEvent) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    send();
  }
};
</script>

<template>
  <div class="flex flex-col gap-2">
    <div v-if="props.reply" class="flex items-center gap-2">
      <div class="grow">
        <Reply
          :reply="{
            id: id(props.reply),
            content: '',
            fallbackUsername: props.reply.from.name,
            fallbackContent: props.reply.content,
          }"
        />
      </div>
      <button
        class="cursor-pointer rounded-xl bg-slate-800 px-2 py-1 whitespace-nowrap text-slate-300 disabled:opacity-50"
        @click="() => emit('stopReplying')"
      >
        X
      </button>
    </div>
    <form class="flex gap-2" @submit="sendEvent">
      <textarea
        class="box-content grow resize-none rounded-lg border-2 border-slate-800 bg-transparent px-2 py-1 focus:outline-2 focus:outline-sky-800 disabled:opacity-50"
        placeholder="Say something!"
        :rows="1"
        v-model="messageContent"
        ref="input"
        @keydown="keydown"
        @input="resize"
      />
      <button
        type="submit"
        class="cursor-pointer rounded-xl bg-slate-800 px-2 py-1 whitespace-nowrap text-slate-300 disabled:opacity-50"
      >
        Send
      </button>
    </form>
  </div>
</template>
