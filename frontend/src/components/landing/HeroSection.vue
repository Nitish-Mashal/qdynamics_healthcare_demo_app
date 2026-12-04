<template>
  <section id="home"
    class="relative scroll-mt-24 overflow-hidden bg-health-bg pb-16 pt-28 sm:pb-20 sm:pt-30 lg:min-h-screen lg:pb-6 lg:pt-20">
    <div
      class="pointer-events-none absolute -right-36 -top-32 h-[440px] w-[440px] rounded-full bg-health-gradient-soft blur-3xl"
      aria-hidden="true" />
    <div
      class="pointer-events-none absolute -bottom-28 -left-36 h-[360px] w-[360px] rounded-full bg-fuchsia-100/50 blur-3xl"
      aria-hidden="true" />

    <div
      class="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:min-h-[calc(100vh-104px)] lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
      <div>
        <p
          class="inline-flex items-center gap-2 rounded-full border border-health-border bg-white px-4 py-1.5 text-sm font-semibold text-health-purple shadow-sm">
          <span class="h-2 w-2 rounded-full bg-health-pink" aria-hidden="true" />
          AI-Powered Healthcare Management System
        </p>

        <h1
          class="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-health-deep sm:text-5xl lg:mt-4 lg:text-[40px] xl:text-[44px]">
          AI-powered healthcare for
          <span class="bg-health-gradient bg-clip-text text-transparent">better care</span>
        </h1>

        <p class="mt-6 max-w-2xl text-lg leading-8 text-health-muted lg:mt-4 lg:text-base lg:leading-7">
          Bring patient records, appointments, clinical workflows, billing,
          pharmacy, and hospital operations together in one AI-powered healthcare workspace.
        </p>

        <div class="mt-8 flex flex-col items-center gap-2 lg:mt-5 xl:flex-row xl:gap-3">
          <!-- Chat-Bot -->
          <a href="https://www.quantumberg.com/Contact" target="_blank" rel="noopener noreferrer"
            class="relative mx-auto block h-[245px] w-full max-w-[320px] rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-health-purple focus-visible:ring-offset-2 xl:mx-0"
            aria-label="Request a demo from Quantumberg">
            <img class="absolute bottom-0 left-0 z-10 w-[100px]" :src="'/AI-Bot-Video.gif'" alt="" aria-hidden="true" />
            <img class="demo-message-animation absolute right-0 top-0 z-10 w-[230px]" :src="'/Request-Demo-Content.png'"
              alt="Want to see AI in action? Experience the smarter, AI-powered version of our platform. Request a demo today." />
          </a>
          <span class="font-[700] text-3xl">Or</span>
          <a :href="loginUrl"
            class="inline-flex shrink-0 items-center justify-center rounded-xl bg-health-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-health-purple focus-visible:ring-offset-2">
            Open Demo App
          </a>
        </div>

        <ul class="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 lg:mt-5 lg:gap-x-3 lg:text-xs">
          <li v-for="highlight in highlights" :key="highlight"
            class="inline-flex items-center gap-1.5 text-sm font-medium text-health-muted">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"
              stroke-linejoin="round" class="h-3.5 w-3.5 text-health-purple" aria-hidden="true">
              <path d="m20 6-11 11-5-5" />
            </svg>
            {{ highlight }}
          </li>
        </ul>
      </div>

      <div class="relative">
        <div class="rounded-[25px] bg-health-gradient p-1.5 shadow-health-panel">
          <div class="overflow-hidden rounded-[22px]  bg-white p-2 sm:p-2">
            <img class="block h-auto w-full rounded-xl" :src="'/files/Healthcare-Operations-Dashboard.png'"
              alt="Healthcare Operations Dashboard" />
          </div>
        </div>
      </div>

    </div>
  </section>
</template>


<script setup>
import { useLoginUrl } from '@/composables/useLoginUrl'

const { loginUrl } = useLoginUrl()
const highlights = ['AI-powered insights', 'Patient-first workflows', 'Connected hospital operations']
</script>