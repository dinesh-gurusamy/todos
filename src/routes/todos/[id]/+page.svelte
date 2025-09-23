<script lang="ts">
	import { Button, buttonVariants } from '$lib/components/ui/button/index.js';
	import { Checkbox } from '$lib/components/ui/checkbox/index.js';
	import { cn } from '$lib/utils';
	import * as Dialog from '$lib/components/ui/dialog/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import { Label } from '$lib/components/ui/label/index.js';
	import { Trash2, Edit3, Plus, CheckCircle2 } from 'lucide-svelte';
	import { enhance } from '$app/forms';
	import { toast } from 'svelte-sonner';
	import {
		AlertDialog,
		AlertDialogAction,
		AlertDialogCancel,
		AlertDialogContent,
		AlertDialogDescription,
		AlertDialogFooter,
		AlertDialogHeader,
		AlertDialogTitle,
		AlertDialogTrigger
	} from '$lib/components/ui/alert-dialog/index.js';
	import Textarea from '$lib/components/ui/textarea/textarea.svelte';

	let { data } = $props();  // todo is now reactive
  let todo = $derived(data?.todo);

</script>

<div
	class="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white"
>
	{#await data?.todo}
		<!-- Loading state -->
		<div class="flex h-full flex-col items-center justify-center gap-4">
			<span class="h-12 w-12 animate-spin rounded-full border-4 border-white/30 border-t-white"
			></span>
			<p class="text-lg text-gray-400">Loading todo...</p>
		</div>
	{:then}
		<!-- Main content -->
		<div class="flex h-full w-full flex-col items-center justify-center p-10">
			<div
				class="flex w-full max-w-5xl flex-col gap-8 rounded-3xl bg-white/10 p-12 shadow-2xl backdrop-blur-xl"
			>
				<!-- Title -->
				<h1 class="text-6xl font-extrabold drop-shadow-lg">{todo.title}</h1>

				<!-- Description -->
				<section class="text-lg text-gray-300">
					<h2 class="mb-2 text-2xl font-semibold">Description</h2>
					<p>{todo.description}</p>
				</section>

				<!-- Status -->
				<div class="mt-6 flex items-center gap-6">
					<span class="text-xl" class:text-green-500={todo.is_completed} class:text-yellow-500={!todo.is_completed}>
						{todo.is_completed ? 'Completed' : 'Not Completed Yet'}
					</span>
				</div>

				<!-- Buttons row -->
				<div class="mt-8 flex gap-6">
					<Dialog.Root>
						<Dialog.Trigger class={buttonVariants({ variant: 'outline' }) + ' flex items-center gap-2 text-gray-600'}>
              <Edit3 class="h-5 w-5" />
							Edit</Dialog.Trigger
						>
						<Dialog.Content class="sm:max-w-[425px]">
							<Dialog.Header>
								<Dialog.Title>Edit Todo</Dialog.Title>
								<Dialog.Description>
									Make changes to your Todo here. Click save when you're done.
								</Dialog.Description>
							</Dialog.Header>
              <form 
              action="?/updateTodo"
              method="POST"
              use:enhance={() => {
                return async ({ result }) => {
                  if (result.type === 'success') {
                    toast('Todo updated successfully!');
                  } else {
                    toast('Error submitting form');
                  }
                };
              }}
              >
							<div class="grid gap-4 py-4">
								<div class="grid grid-cols-4 items-center gap-4">
									<Label for="name" class="text-right">Title</Label>
                  <input type="hidden" id="id" name="id" value={data.todo.id} />
									<Input id="title"  name="title" value={data.todo.title} class="col-span-3" />
								</div>
								<div class="grid grid-cols-4 items-center gap-4">
									<Label for="username" class="text-right">Description</Label>
									<Textarea id="description" name="description" value={data.todo.description} class="col-span-3" />
								</div>
							</div>
							<Dialog.Footer>
								<Button type="submit">Save changes</Button>
							</Dialog.Footer>
              </form>
						</Dialog.Content>
					</Dialog.Root>

					<AlertDialog>
						<AlertDialogTrigger>
							<Button variant="destructive" type="button">
								<Trash2 class="h-5 w-5" />
								Delete
							</Button>
						</AlertDialogTrigger>
						<AlertDialogContent>
							<AlertDialogHeader>
								<AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
								<AlertDialogDescription>
									This action cannot be undone. This will permanently delete your todo and remove
									your data from our servers.
								</AlertDialogDescription>
							</AlertDialogHeader>
							<AlertDialogFooter>
								<AlertDialogCancel>Cancel</AlertDialogCancel>
								<form
									method="POST"
									action="?/deleteTodo"
									use:enhance={() => {
										return async ({ result }) => {
											if (result.type === 'success') {
												toast('Todo deleted successfully!');
											} else {
												toast('Error submitting form');
											}
										};
									}}
								>
									<input type="hidden" name="id" value={data.todo.id} />
									<AlertDialogAction type="submit">Continue delete</AlertDialogAction>
								</form>
							</AlertDialogFooter>
						</AlertDialogContent>
					</AlertDialog>

					{#if !todo.is_completed}
						<form
							action="?/completeTodo"
							method="POST"
							use:enhance={() => {
								return async ({ result }) => {
									if (result.type === 'success') {

										toast('Todo marked as complete!');
										todo = { ...todo, is_completed: true };
									} else {
                    toast('Error submitting form');
									}
								};
							}}
						>
							<Button
								variant="default"
								type="submit"
								name="id"
								value={data.todo.id}
								class="flex items-center gap-2 bg-green-600 hover:bg-green-700"
							>
								<CheckCircle2 class="h-5 w-5" /> Mark as Complete
							</Button>
						</form>
					{:else}
						<form
							action="?/undoCompleteTodo"
							method="POST"
							use:enhance={() => {
                return async ({ result }) => {
                  if (result.type === 'success') {
                    toast('Todo marked as incomplete!');
                    todo = { ...todo, is_completed: false };
										
									} else {
										toast('Error submitting form');
									}
								};
							}}
						>
							<Button
								variant="default"
								type="submit"
								name="id"
								value={data.todo.id}
								class="flex items-center gap-2 bg-green-600 hover:bg-green-700"
							>
								<CheckCircle2 class="h-5 w-5" /> Undo Complete
							</Button>
						</form>
					{/if}
				</div>
			</div>
		</div>
	{/await}
</div>
