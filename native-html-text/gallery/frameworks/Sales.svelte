<script lang="ts">
  let { amount }: { amount: number } = $props();
  let percent = $derived(Math.round(amount / 10));
</script>

<div class="sales">
  <b>{amount}</b>
  <span>{percent}%</span>
</div>

<style>
  .sales {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 5px 8px;
    border-radius: 8px;
    background: #ffe5d7;
    color: #9a3704;
    font: 600 12px/20px system-ui;
  }
  .sales b { font-size: 16px }
</style>
