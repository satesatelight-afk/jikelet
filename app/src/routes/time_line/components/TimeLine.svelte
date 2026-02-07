<script module>
	function change_active_bg_button(active_number: number, self_number: number) {
		if (active_number == self_number) {
			return 'timeline-end timeline-box bg-primary text-base';
		} else {
			return 'timeline-end timeline-box text-base';
		}
	}
</script>

<script lang="ts">
	import TimeLineCheckPoint from '$lib/components/TimeLineCheckPoint.svelte';
	import { TimeLines, TimeLine } from '$lib/types/timeline';
	import Markdown from 'svelte-exmarkdown';

	let timeline_title = '日本史のタイムライン';
	let timeline_datas: TimeLines = [
		{
			title: '縄文時代',
			content: '1万数千年前～紀元前3500年前',
			detail_content: '縄文土器・土偶が発見される'
		},
		{
			title: '弥生時代',
			content: '紀元前500年前～西暦57年',
			detail_content:
				'# 紀元前 500 年  \n菜畑遺跡で水田稲作が広まる  \n青銅器や鉄器が大陸から伝わ紀元前 400 年頃	 吉野ヶ里遺跡の環濠集落　ムラからクニへ57	 	 倭の奴国王が後漢に使いを送る'
		},
		{ title: '古墳時代', content: 'iPod', detail_content: '' },
		{ title: '飛鳥時代', content: 'iPhone', detail_content: '' },
		{ title: '奈良時代', content: 'Apple Watch', detail_content: '' },
		{ title: '平安時代', content: 'AI is dead', detail_content: '' },
		{ title: '鎌倉時代', content: 'AI is dead', detail_content: '' }
	];
	let detail_number: number = $state(0);

	let timeline_length: number = timeline_datas.length;
</script>

{#snippet timeline(timeline_data: TimeLine, index: number, timeline_length: number)}
	<li>
		{#if index > 0}
			<hr />
		{/if}

		<TimeLineCheckPoint title={timeline_data.title} />
		<button
			class={change_active_bg_button(detail_number, index)}
			onclick={() => (detail_number = index)}
		>
			{timeline_data.content}
		</button>

		{#if index >= 0 && index + 1 !== timeline_length}
			<hr />
		{/if}
	</li>
{/snippet}

<h1 class="text-lg">{timeline_title}</h1>
<ul class="timeline">
	{#each timeline_datas as timeline_data, index}
		{@render timeline(timeline_data, index, timeline_length)}
	{/each}
</ul>

{#if typeof detail_number == 'number'}
	<div class="prose prose-sm max-w-none transition-all">
		<Markdown md={timeline_datas[detail_number].detail_content} />
	</div>
{/if}
