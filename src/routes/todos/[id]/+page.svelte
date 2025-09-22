<script lang="ts">
  import { Button } from "$lib/components/ui/button/index.js";
  import { Checkbox } from "$lib/components/ui/checkbox/index.js";
  import { Trash2, Edit3, Plus } from "lucide-svelte";

  let { data } = $props();
</script>

<div class="min-h-screen w-full bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white relative overflow-hidden">
  {#await data?.todo}
  <!-- Loading state -->
    <div class="flex flex-col items-center justify-center h-full gap-4">
      <span class="animate-spin border-4 border-white/30 border-t-white rounded-full w-12 h-12"></span>
      <p class="text-gray-400 text-lg">Loading todo...</p>
    </div>
    {:then}
    <!-- Main content -->
    <div class="h-full w-full flex flex-col justify-center items-center p-10">
      <div class="w-full max-w-5xl bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-12 flex flex-col gap-8">
        <!-- Title -->
        <h1 class="text-6xl font-extrabold drop-shadow-lg">{data.todo.title}</h1>

        <!-- Description -->
        <section class="text-lg text-gray-300">
          <h2 class="text-2xl font-semibold mb-2">Description</h2>
          <p>{data.todo.description}</p>
        </section>

        <!-- Status -->
        <div class="flex items-center gap-6 mt-6">
          <Checkbox checked={data.todo.completed} />
          <span class="text-xl">{data.todo.completed ? "Completed" : "Not Completed"}</span>
        </div>

        <!-- Buttons inside card -->
        <div class="flex gap-6 mt-8">
          <Button variant="outline" class="flex items-center gap-2 text-gray-600">
            <Edit3 class="w-5 h-5" /> Edit
          </Button>
          <Button variant="destructive" class="flex items-center gap-2">
            <Trash2 class="w-5 h-5" /> Delete
          </Button>
        </div>
      </div>
    </div>
    {/await}
</div>
