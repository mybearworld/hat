<script setup lang="ts">
import { ref } from "vue";
import { useChatStore } from "../lib/chat";

const chatStore = useChatStore();

const username = ref<string>("");
const password = ref<string>("");
const loggingIn = ref<boolean>(false);
const issue = ref<string>();

const logIn = async (e: SubmitEvent) => {
  e.preventDefault();
  loggingIn.value = true;
  const response = await chatStore.logIn(username.value, password.value);
  loggingIn.value = false;
  issue.value = response.error ? response.message : undefined;
};
</script>

<template>
  <div class="flex flex-col gap-2">
    <div class="text-3xl font-bold">Log into wasteof.money</div>
    <p>
      Log in with your
      <a
        class="text-sky-400 underline"
        href="https://wasteof.money"
        target="_blank"
        >wasteof.money</a
      >
      account. You'll need password authentication to be enabled.
    </p>
    <form class="rounded-xl" @submit="logIn">
      <div class="space-y-4">
        <label class="flex w-56 flex-col">
          Username:
          <input
            class="rounded-lg border-2 border-slate-800 bg-transparent px-1 focus:outline-2 focus:outline-sky-800 disabled:cursor-not-allowed disabled:opacity-60"
            type="text"
            required
            v-model="username"
          />
        </label>
        <label class="flex w-56 flex-col">
          Password:
          <input
            class="rounded-lg border-2 border-slate-800 bg-transparent px-1 focus:outline-2 focus:outline-sky-800 disabled:cursor-not-allowed disabled:opacity-60"
            type="password"
            required
            v-model="password"
          />
        </label>
        <div>
          <button
            class="cursor-pointer rounded-xl bg-slate-800 px-2 py-1 disabled:cursor-not-allowed disabled:opacity-60"
            type="submit"
            :disabled="loggingIn"
          >
            Login
          </button>
          <div v-if="issue">{{ issue }}</div>
        </div>
      </div>
    </form>
  </div>
</template>
