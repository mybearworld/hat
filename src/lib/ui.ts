import { defineStore, acceptHMRUpdate } from "pinia";
import { effect, ref } from "vue";

export const useUIStore = defineStore("ui", () => {
  const highlighted = ref<string>();
  effect(() => {
    document.getElementById("post-" + highlighted.value)?.scrollIntoView();
  });

  return {
    highlighted,
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useUIStore, import.meta.hot));
}
