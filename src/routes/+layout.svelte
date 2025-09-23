<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import { Toaster } from '$lib/components/ui/sonner/index.js';
	// import { prefetch } from '@sveltejs/kit'; // Removed: not exported by SvelteKit
	import { goto } from '$app/navigation';
	import { Button, buttonVariants } from '$lib/components/ui/button/index.js';
	import * as Dialog from '$lib/components/ui/dialog/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import { Label } from '$lib/components/ui/label/index.js';
	import { Checkbox } from '$lib/components/ui/checkbox/index.js';
	import { Textarea } from '$lib/components/ui/textarea/index.js';
	import { enhance } from '$app/forms';
	import { toast } from 'svelte-sonner';
	let { children, data } = $props();
	console.log('Layout data:', data);
	let todoTitle = $state('');
	let todoDescription = $state('');
</script>

<Toaster />

<div class="flex min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
	<!-- Sidebar -->
	<aside class="w-64 border-r border-gray-700 bg-black/40 p-4 backdrop-blur-md">
		<div class="mb-4 text-2xl font-bold">
			<a href="/">Todos</a>
		</div>

		<Dialog.Root>
			<Dialog.Trigger
				class={buttonVariants({ variant: 'default' }) +
					' mb-10 rounded-xl bg-blue-600 px-6 py-3 text-lg text-white shadow-lg transition hover:bg-blue-700'}
			>
				➕ Add Todo
			</Dialog.Trigger>

			<!-- Add Todo Dialog -->
			<Dialog.Content class="rounded-2xl bg-white p-6 shadow-2xl sm:max-w-[500px]">
				<Dialog.Header class="mb-4">
					<Dialog.Title class="text-2xl font-bold text-gray-800">Add New Todo</Dialog.Title>
					<Dialog.Description class="text-sm text-gray-500">
						Fill out the details for your new task and save it.
					</Dialog.Description>
				</Dialog.Header>
				<form
					method="POST"
					action="/?/add"
					use:enhance={({ formData }) => {
						formData.set('title', todoTitle);
						formData.set('description', todoDescription);

						return async ({ result }) => {
							if (result.type === 'success') {
								toast('Todo added successfully!');
								todoTitle = todoDescription = '';
							} else {
								toast('Error submitting form');
							}
						};
					}}
					class="space-y-6"
				>
					<div class="grid grid-cols-4 items-center gap-4">
						<Label for="title" class="text-right font-medium">Title</Label>
						<Input
							id="title"
							name="title"
							placeholder="Enter todo title"
							bind:value={todoTitle}
							required
							class="col-span-3"
						/>
					</div>
					<div class="grid grid-cols-4 items-start gap-4">
						<Label for="description" class="pt-2 text-right font-medium">Description</Label>
						<Textarea
							id="description"
							name="description"
							placeholder="Enter details..."
							bind:value={todoDescription}
							class="col-span-3"
						/>
					</div>
					<Dialog.Footer class="flex justify-end gap-3 pt-4">
						<Dialog.Close>
							<Button
								type="reset"
								variant="outline"
								onclick={() => {
									todoTitle = '';
									todoDescription = '';
								}}
							>
								Cancel
							</Button>
						</Dialog.Close>
						<Button type="submit" class="bg-blue-600 text-white hover:bg-blue-700">Save Todo</Button
						>
					</Dialog.Footer>
				</form>
			</Dialog.Content>
		</Dialog.Root>
		{#if data?.todos}
			<nav class="space-y-2">
				{#each data.todos as todo}
					<button
						onclick={() => goto(`/todos/${todo.id}`)}
						class="block w-full rounded-lg px-3 py-2 text-left transition
               {page.url.pathname === `/todos/${todo.id}`
							? 'bg-white/20 font-bold'
							: 'hover:bg-white/10'}"
					>
						{todo.title}
					</button>
				{/each}
			</nav>
		{/if}
	</aside>

	<!-- Main content area -->
	<main class="flex-1 overflow-y-auto p-6">
		{@render children?.()}
	</main>
</div>
