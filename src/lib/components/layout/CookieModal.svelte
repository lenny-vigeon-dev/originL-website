<!--
---
component: CookieModal
category: feedback
description: Cookie notice bar shown until the visitor accepts it, then hidden for a year. Rendered once by the root layout.
---
-->
<script lang="ts">
  import Cookies from 'js-cookie';
  import { onMount } from 'svelte';

  const cookieName = 'cookieInfo';
  let visible = $state(false);

  onMount(() => {
    visible = Cookies.get(cookieName) !== 'true';
  });

  function accept(): void {
    Cookies.set(cookieName, 'true', { expires: 365 });
    visible = false;
  }
</script>

{#if visible}
  <div class="w-full border-t border-[var(--color2)] bg-[var(--color5)]">
    <div class="m-4 flex items-center justify-between gap-4">
      <p class="text-[var(--color4)]">Ce site ne récupère pas d’informations personnelles sur ses utilisateurs.</p>
      <button
        type="button"
        class="shrink-0 cursor-pointer rounded-[5px] bg-[var(--color4)] px-6 py-2 text-[var(--color1)] transition-colors hover:bg-[var(--color3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color4)]"
        onclick={accept}
      >
        OK
      </button>
    </div>
  </div>
{/if}