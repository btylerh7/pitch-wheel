<script lang="ts">
    import { onMount } from 'svelte';
    import { getPercentAlongCircle, initCircle, percentOffset } from './circle.ts';
    import * as Tone from 'tone';
    import { buildPitches, setPitch, type Octaves } from './pitch.ts';
    let percent = $state(10);
    let currentPitch = $state(20);
    let dragging = false;
    let playing = $state(false);
    const pitches: Octaves = buildPitches();
    const synth = new Tone.Synth().toDestination();

    // As long as playing is true, play sound
    $effect(() => {
        playing ? synth.triggerAttack(currentPitch) : synth.triggerRelease();
    });

    const getCenterCoords = (el: HTMLElement) => {
        const boundingRect = el.getBoundingClientRect();
        const cx = boundingRect.left + boundingRect.width / 2;
        const cy = boundingRect.top + boundingRect.height / 2;
        return { cx, cy };
    };

    onMount(async () => {
        initCircle(percent);
        currentPitch = setPitch(currentPitch);
        await Tone.start();
    });
    const handlePointerDown = (e: PointerEvent) => {
        dragging = true;
        const { cx, cy } = getCenterCoords(e.target as HTMLElement);
        moveToClick(e.clientX, e.clientY, cx, cy);
    };
    const handlePointerMove = (e: PointerEvent) => {
        if (dragging == true) {
            const { cx, cy } = getCenterCoords(e.target as HTMLElement);
            moveToClick(e.clientX, e.clientY, cx, cy);
        }
    };
    const handlePointerUp = (e: PointerEvent) => {
        dragging = false;
        const { cx, cy } = getCenterCoords(e.target as HTMLElement);
        moveToClick(e.clientX, e.clientY, cx, cy);
    };
    const moveToClick = (clientX: number, clientY: number, cx: number, cy: number) => {
        const percent = getPercentAlongCircle(clientX, clientY, cx, cy);
        currentPitch = setPitch(percent);
        document.getElementById('input')!.style.strokeDashoffset =
            percentOffset(percent).toString();
    };
</script>

<div>
    <button onclick={() => (playing = !playing)} type="button">
        {playing ? 'Stop' : 'Start'}
    </button>
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        onpointerdown={handlePointerDown}
        onpointermove={handlePointerMove}
        onpointerup={handlePointerUp}
        onpointercancel={handlePointerUp}
        role="slider"
        aria-valuenow={currentPitch}
        tabindex="-1"
    >
        <circle cx="50" cy="50" r="40" id="circle" />
        <circle cx="50" cy="50" r="40" id="input" />
    </svg>
    <p id="current-pitch">{currentPitch} Hz</p>
</div>
<div>
    {#each pitches.keys() as octave}
        <p>{octave}</p>
    {/each}
</div>

<style>
    div {
        --accent-color: coral;
        display: flex;
        gap: 1rem;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        position: relative;
    }
    button {
        --light-accent: hsl(from var(--accent-color) h 50 70);
        width: fit-content;
        padding: 0.25em 0.5em;
        background: linear-gradient(to right bottom, var(--accent-color), var(--light-accent));
        border: none;
        font-size: 1.25rem;
        border-radius: 0.2rem;
        box-shadow: 1px 1px 5px var(--light-accent);
    }
    svg {
        width: 500px;
        height: 500px;
    }
    #current-pitch {
        font-size: 2.25rem;
        position: absolute;
        top: 50%;
        left: 50%;
        /* magic numbered the translate Y a little bit */
        transform: translateX(-50%) translateY(-80%);
    }
    #circle {
        stroke: var(--text-color);
        stroke-width: 20px;
        fill: none;
    }
    #input {
        stroke: var(--accent-color);
        stroke-width: 10px;
        fill: none;
        transform-origin: center;
        transform: rotate(-90deg);
    }
</style>
