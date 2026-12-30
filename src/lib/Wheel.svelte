<script lang="ts">
    import { onMount } from 'svelte';
    import { getPercentAlongCircle, initCircle, percentOffset } from './circle.ts';
    import * as Tone from 'tone';
    import { buildPitches, getPercentage, setPitch, type Octaves } from './pitch.ts';
    import AppButton from './AppButton.svelte';
    let percent = $state(10);
    let currentPitch = $state(20);
    let dragging = false;
    let playing = $state(false);
    let selectedPitch = $state('C');
    let selectedOctave = $state(1);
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
    const updatePitch = () => {
        const pitchValue = pitches.get(selectedOctave)?.get(selectedPitch);
        if (pitchValue) {
            const percentage = getPercentage(pitchValue);
            currentPitch = pitchValue;
            setPitch(pitchValue);
            document.getElementById('input')!.style.strokeDashoffset =
                percentOffset(percentage).toString();
        }
    };
</script>

<div class="wrapper">
    <div class="pitch-wheel">
        <AppButton
            onClick={() => (playing = !playing)}
            innerText={playing ? 'Stop' : 'Start'}
            isSelect={false}
            isActive={false}
        />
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
    <div class="pitch-finder">
        <h2>Find a specific pitch</h2>
        <p>Select an octave and a note to assign a specific pitch</p>
        <h3>Octave</h3>
        <div class="button-row">
            {#each pitches.keys() as octave}
                <AppButton
                    innerText={octave.toString()}
                    isActive={selectedOctave == octave}
                    onClick={() => (selectedOctave = octave)}
                    isSelect={true}
                />
            {/each}
        </div>
        <h3>Note</h3>
        <div class="button-row">
            {#each pitches.get(1)?.keys() as note}
                <AppButton
                    innerText={note.toString()}
                    isActive={selectedPitch == note}
                    onClick={() => (selectedPitch = note)}
                    isSelect={true}
                />
            {/each}
        </div>
        <AppButton
            innerText="Set Pitch"
            onClick={() => updatePitch()}
            isSelect={false}
            isActive={false}
        />
    </div>
</div>

<style>
    .wrapper {
        display: grid;
        @media (width > 1200px) {
            grid-template-columns: 1fr 1fr;
        }
        gap: 2em;
        align-items: start;
    }
    h2 {
        @media (width > 1200px) {
            margin-top: 0;
        }
    }
    h3 {
        font-size: 1.5em;
        margin-block: 1.5em;
    }
    .pitch-wheel {
        --accent-color: coral;
        display: flex;
        gap: 2rem;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        position: relative;
    }
    .pitch-finder {
        display: flex;
        gap: 1rem;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 0;
    }
    .button-row {
        display: grid;
        width: 100%;
        max-width: 500px;
        /* display: flex; */
        /* flex-direction: row; */
        justify-content: center;
        justify-items: center;
        align-items: center;
        grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));
        row-gap: 1rem;
        column-gap: 0;
    }
    svg {
        width: 100%;
        max-width: 500px;
        height: 100%;
        aspect-ratio: 1;
    }
    #current-pitch {
        font-size: 1.5rem;
        @media (width > 300px) {
            font-size: 2.25rem;
        }
        position: absolute;
        top: 50%;
        left: 50%;
        text-align: center;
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
