<script lang="ts">
  import {CheckCircle, ListTodo, Sparkles, PlusCircle} from "lucide-svelte";
</script>

<div class="space-y-16">
  <!-- Hero Section -->
  <section class="relative rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 p-12 shadow-2xl overflow-hidden">
    <div class="relative z-10 max-w-3xl">
      <h1 class="text-5xl font-extrabold text-white drop-shadow-lg">
        My Todo App
      </h1>
      <p class="mt-4 text-lg text-white/90">
        Organize your tasks, boost productivity, and never miss a deadline with this simple yet powerful Todo application.
      </p>
    </div>
    <div class="absolute right-0 top-0 h-full w-1/3 opacity-30">
      <Sparkles class="h-full w-full text-white/60" />
    </div>
  </section>

  <!-- Features Section -->
  <section>
    <h2 class="mb-8 text-3xl font-bold text-white">✨ Features</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div class="rounded-2xl bg-white/10 backdrop-blur-lg p-6 shadow-xl hover:shadow-2xl transition">
        <CheckCircle class="mb-4 h-10 w-10 text-green-400" />
        <h3 class="text-xl font-semibold text-white">Task Completion</h3>
        <p class="mt-2 text-gray-300">
          Mark your todos as completed with a single click using the intuitive checkbox system.
        </p>
      </div>

      <div class="rounded-2xl bg-white/10 backdrop-blur-lg p-6 shadow-xl hover:shadow-2xl transition">
        <ListTodo class="mb-4 h-10 w-10 text-blue-400" />
        <h3 class="text-xl font-semibold text-white">Organized Lists</h3>
        <p class="mt-2 text-gray-300">
          View all your todos in a clean, structured interface with status indicators.
        </p>
      </div>

      <div class="rounded-2xl bg-white/10 backdrop-blur-lg p-6 shadow-xl hover:shadow-2xl transition">
        <PlusCircle class="mb-4 h-10 w-10 text-pink-400" />
        <h3 class="text-xl font-semibold text-white">Quick Add</h3>
        <p class="mt-2 text-gray-300">
          Add new tasks instantly with a beautiful dialog form — title and description included.
        </p>
      </div>

      <div class="rounded-2xl bg-white/10 backdrop-blur-lg p-6 shadow-xl hover:shadow-2xl transition">
        <Sparkles class="mb-4 h-10 w-10 text-yellow-400" />
        <h3 class="text-xl font-semibold text-white">Sleek UI</h3>
        <p class="mt-2 text-gray-300">
          Designed with gradients, glassmorphism, and smooth transitions for an extraordinary experience.
        </p>
      </div>
    </div>
  </section>

  <!-- Call to Action -->
  <section class="rounded-2xl bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 p-10 text-center shadow-lg">
    <h2 class="text-3xl font-bold text-white">🚀 Get Started Today</h2>
    <p class="mt-3 text-gray-200">
      Click on "Add Todo" in the sidebar to start managing your tasks effectively.
    </p>
  </section>
</div>
