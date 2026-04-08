<script setup lang="ts">
import type { ExplorerItem } from "@web-types";
import { UiActionLink, UiSurfaceCard } from "@ui";

const tags: string[] = ["BTC", "EVM", "High Throughput", "Move", "Layer 2"];

type ExplorerSeed = [string, string, string, string, string];

const explorerSeeds: ExplorerSeed[] = [
  ["Bitcoin", "BTC", "Mempool.space", "https://mempool.space/", "面向比特币的区块、交易、手续费和内存池查看器。"],
  [
    "Ethereum",
    "EVM",
    "Etherscan",
    "https://etherscan.io/",
    "以太坊主网最常用的区块链浏览器，可查看地址、合约和交易详情。",
  ],
  ["BNB Chain", "EVM", "BscScan", "https://bscscan.com/", "BNB Chain 主流浏览器，支持代币、地址、合约和区块查询。"],
  [
    "Polygon",
    "EVM",
    "PolygonScan",
    "https://polygonscan.com/",
    "Polygon PoS 常用浏览器，适合查看交易、地址余额和代币活动。",
  ],
  ["Arbitrum", "Layer 2", "Arbiscan", "https://arbiscan.io/", "Arbitrum One 主流浏览器，适合查询 L2 交易和合约交互。"],
  ["Base", "Layer 2", "BaseScan", "https://basescan.org/", "Base 生态常用浏览器，可快速查看地址、交易和代币信息。"],
  [
    "Avalanche C-Chain",
    "EVM",
    "Snowtrace",
    "https://snowtrace.io/",
    "Avalanche C-Chain 浏览器，适合查看合约、代币和交易数据。",
  ],
  [
    "Solana",
    "High Throughput",
    "Solana Explorer",
    "https://explorer.solana.com/",
    "Solana 官方浏览器，可查看账户、交易、Slot 和程序数据。",
  ],
  [
    "TRON",
    "High Throughput",
    "TRONSCAN",
    "https://tronscan.org/",
    "TRON 生态主流浏览器，可查 TRX、TRC20、账户和资源信息。",
  ],
  [
    "TON",
    "High Throughput",
    "TON Viewer",
    "https://tonviewer.com/",
    "TON 常用浏览器，适合查看地址、交易、Jetton 和 NFT 数据。",
  ],
  [
    "Aptos",
    "Move",
    "Aptos Explorer",
    "https://explorer.aptoslabs.com/",
    "Aptos Labs 提供的浏览器，可查看账户、交易、验证者和区块。",
  ],
  ["Sui", "Move", "SuiScan", "https://suiscan.xyz/", "Sui 生态常用浏览器，可查看对象、交易、Epoch 和验证者。"],
];

const explorers: ExplorerItem[] = explorerSeeds.map(([chain, category, explorer, url, desc]) => ({
  chain,
  category,
  explorer,
  url,
  desc,
}));
</script>

<template>
  <div class="grid gap-5">
    <UiSurfaceCard class="px-6 py-8 md:px-8 md:py-9">
      <p class="hero-badge inline-flex rounded-full px-3 py-1 text-sm font-semibold">{{ $t("directory.badge") }}</p>
      <h1 class="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">{{ $t("directory.title") }}</h1>
      <p class="mt-4 max-w-3xl leading-7 text-[var(--text-soft)]">{{ $t("directory.desc") }}</p>
      <div class="mt-6 flex flex-wrap gap-2.5">
        <span v-for="tag in tags" :key="tag" class="tag rounded-full px-3 py-1.5 text-sm">
          {{ tag }}
        </span>
      </div>
    </UiSurfaceCard>

    <section class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <a
        v-for="item in explorers"
        :key="item.chain"
        :href="item.url"
        class="explorer-card grid gap-3 rounded-2xl border px-5 py-5 shadow-[0_18px_40px_rgba(15,23,42,0.08)] transition-transform duration-200 hover:-translate-y-1"
        target="_blank"
        rel="noreferrer"
      >
        <div class="card-top flex items-center justify-between gap-3">
          <h2 class="text-lg font-semibold">{{ item.chain }}</h2>
          <span class="text-sm">{{ item.explorer }}</span>
        </div>
        <p class="meta">{{ item.category }}</p>
        <p class="desc">{{ item.desc }}</p>
        <UiActionLink as="span" tone="primary" class="pointer-events-none w-fit">
          {{ $t("directory.open") }}
        </UiActionLink>
      </a>
    </section>
  </div>
</template>

<style scoped lang="scss">
.hero-badge {
  background: rgba(37, 99, 235, 0.14);
  color: #2563eb;
}

.tag {
  background: var(--bg-muted);
  color: var(--text-soft);
}

.explorer-card {
  border-color: var(--border-color);
  background: var(--bg-elevated);
  color: var(--text-main);

  .card-top {
    span {
      color: var(--text-soft);
    }
  }

  .meta {
    color: var(--text-soft);
  }

  .desc {
    color: var(--text-muted);
  }
}
</style>
