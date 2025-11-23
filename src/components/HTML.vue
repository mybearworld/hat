<script setup lang="ts">
import { computed, defineProps } from "vue";
import DOMPurify from "dompurify";

const props = defineProps<{
  html: string;
}>();

const sanitized = computed(() =>
  DOMPurify.sanitize(props.html, {
    ALLOWED_TAGS: [
      "h2",
      "b",
      "strong",
      "i",
      "em",
      "u",
      "s",
      "mark",
      "blockquote",
      "ul",
      "ol",
      "li",
      "pre",
      "code",
      "img",
      "p",
    ],
    ALLOWED_ATTR: ["alt", "src"],
  }),
);
</script>

<template>
  <div class="html" v-html="sanitized" />
</template>
