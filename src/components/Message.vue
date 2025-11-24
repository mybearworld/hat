<script setup lang="ts">
import { computed, defineProps, effect, ref } from "vue";
import ReplyComponent from "./Reply.vue";
import type { Message } from "../lib/chat";
import { formatDate } from "../lib/formatDate";
import HTML from "./HTML.vue";
import { id } from "../lib/id";
import { getReply } from "../lib/getReply";
import { useUIStore } from "../lib/ui";

const props = defineProps<{
  message: Message;
}>();
const emit = defineEmits<{
  (e: "reply", message: Message): void;
}>();

const uiStore = useUIStore();

effect(() => {
  if (uiStore.highlighted === id(props.message) && element.value) {
    element.value.dataset.highlighted = "";
    uiStore.highlighted = undefined;
    setTimeout(() => {
      if (!element.value) return;
      delete element.value.dataset.highlighted;
    }, 500);
  }
});

const element = ref<HTMLDivElement>();
const raw = ref(false);
const reply = computed(() => getReply(props.message.content));

const setReply = () => {
  emit("reply", props.message);
};
</script>

<template>
  <div class="flex gap-2" :id="'post-' + id(props.message)">
    <a
      :href="`https://wasteof.money/users/${props.message.from.name}`"
      target="_blank"
    >
      <img
        :src="`https://api.wasteof.money/users/${props.message.from.name}/picture`"
        class="mt-1 h-10 min-h-10 w-10 min-w-10"
        :height="40"
        :width="40"
      />
    </a>
    <div
      class="flex grow flex-col overflow-auto rounded-xl bg-slate-800 px-2 py-1 text-slate-300 transition-colors duration-400 data-highlighted:bg-slate-700"
      ref="element"
    >
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <a
            :href="`https://wasteof.money/users/${props.message.from.name}`"
            target="_blank"
          >
            <span class="font-bold whitespace-nowrap">
              {{ props.message.from.name }}
            </span>
          </a>
          <div class="visible w-full text-sm italic opacity-40">
            {{ formatDate(props.message.time) }}
          </div>
        </div>
        <div class="flex gap-2">
          <button
            class="cursor-pointer text-sky-400 underline"
            @click="() => (raw = !raw)"
          >
            {{ raw ? "Rendered" : "Raw" }}
          </button>
          <button
            class="cursor-pointer text-sky-400 underline"
            @click="setReply"
          >
            Reply
          </button>
        </div>
      </div>
      <div>
        <div class="overflow-y-auto">
          <ReplyComponent :reply="reply" v-if="reply" />
          <pre v-if="raw">{{ props.message.content }}</pre>
          <HTML :html="reply ? reply.content : props.message.content" v-else />
        </div>
      </div>
    </div>
  </div>
</template>
