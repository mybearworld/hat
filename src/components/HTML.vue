<script setup lang="ts">
import { computed, defineProps } from "vue";
import DOMPurify from "dompurify";
import linkifyHTML from "linkify-html";
import "linkify-plugin-mention";

const props = defineProps<{
  html: string;
}>();

const sanitized = computed(() => {
  const doc = new DOMParser().parseFromString(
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
    "text/html",
  );
  doc.querySelectorAll("img").forEach((img) => {
    if (!img.src.match(/^https?:\/\/i\.ibb\.co\//)) {
      img.remove();
    }
  });
  return linkifyHTML(doc.body.innerHTML, {
    formatHref: {
      mention: (u) => `https://wasteof.money/users${u}`,
    },
  });
});
</script>

<template>
  <div class="html" v-html="sanitized" />
</template>
