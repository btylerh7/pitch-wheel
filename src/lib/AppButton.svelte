<script lang="ts">
    // Thank you to Duolingo for the style inspiration: https://duolingo.com
    // Also an example found at https://getcssscan.com/css-buttons-examples
    interface Props {
        isActive: boolean;
        innerText: string;
        isSelect: boolean;
        onClick: () => void;
    }
    const { isActive, innerText, isSelect, onClick }: Props = $props();
</script>

<button class:active={isActive} class:select={isSelect} onclick={onClick}>{innerText}</button>

<style>
    button {
        --border-radius: 12px;
        --border-color: hsl(from coral h 80 45);
        --lip-width: 4px;
        --background: hsl(from coral h 80 60);
        --light-accent: hsl(from var(--accent-color) h 50 70);
        line-height: 1.5rem;
        color: white;
        cursor: pointer;
        width: fit-content;
        padding: 0.25em 0.5em;
        /* background: linear-gradient(to right bottom, var(--accent-color), var(--light-accent)); */
        font-size: 1.5rem;
        position: relative;
        background: none;
        border-color: transparent;
        border-style: solid;
        border-radius: var(--border-radius);
        border-width: 0 0 var(--lip-width);
        /* box-shadow: 1px 1px 5px var(--light-accent); */
        &::after {
            content: '';
            inset: 0;
            position: absolute;
            color: var(--border-color);
            border-color: var(--border-color);
            border-style: solid;
            border-width: 0.5px 0.5px 0;
            background-color: var(--background);
            border-radius: var(--border-radius);
            box-shadow: 0 var(--lip-width) 0;
            z-index: -1;
        }
    }
    .select {
        background-color: transparent;
        &:not(.active)::after {
            --background: transparent;
            --border-color: hsl(from #333 h s 80);
        }
    }
</style>
