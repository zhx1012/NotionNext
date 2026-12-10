/* eslint-disable react/no-unknown-property */
import CONFIG from './config'
import { siteConfig } from '@/lib/config'
import { themeConsoleStyle } from '@/lib/themeConsoleStyle'

const Style = () => (
  <style jsx global>{`
    #theme-simple {
      --simple-bg: ${siteConfig('SIMPLE_COLOR_BG', null, CONFIG)};
      --simple-surface: ${siteConfig('SIMPLE_COLOR_CARD', null, CONFIG)};
      --simple-text: ${siteConfig('SIMPLE_COLOR_TITLE', null, CONFIG)};
      --simple-muted: ${siteConfig('SIMPLE_COLOR_TEXT_SECONDARY', null, CONFIG)};
      --simple-accent: ${siteConfig('SIMPLE_COLOR_PRIMARY', null, CONFIG)};
      --simple-line: ${siteConfig('SIMPLE_COLOR_BORDER', null, CONFIG)};
      color: var(--simple-text);
      background: var(--simple-bg);
      font-family:
        -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC',
        'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
      line-height: 1.65;
      overflow-wrap: anywhere;
      -webkit-font-smoothing: antialiased;
      color-scheme: light;
    }
    .dark #theme-simple {
      --simple-bg: ${siteConfig('SIMPLE_COLOR_BG_DARK', null, CONFIG)};
      --simple-surface: ${siteConfig('SIMPLE_COLOR_CARD_DARK', null, CONFIG)};
      --simple-text: ${siteConfig('SIMPLE_COLOR_TITLE_DARK', null, CONFIG)};
      --simple-muted: ${siteConfig('SIMPLE_COLOR_TEXT_SECONDARY_DARK', null, CONFIG)};
      --simple-accent: ${siteConfig('SIMPLE_COLOR_PRIMARY_DARK', null, CONFIG)};
      --simple-line: ${siteConfig('SIMPLE_COLOR_BORDER_DARK', null, CONFIG)};
      color-scheme: dark;
    }
    #theme-simple *,
    #theme-simple *::before,
    #theme-simple *::after {
      box-sizing: border-box;
    }
    #theme-simple a,
    #theme-simple button {
      -webkit-tap-highlight-color: transparent;
    }
    #theme-simple a {
      text-underline-offset: 0.22em;
    }
    #theme-simple a:hover {
      color: var(--simple-accent);
    }
    #theme-simple button {
      font: inherit;
      cursor: pointer;
    }
    #theme-simple button:disabled {
      cursor: wait;
      opacity: 0.6;
    }
    #theme-simple a:focus-visible,
    #theme-simple button:focus-visible,
    #theme-simple input:focus-visible,
    #theme-simple summary:focus-visible {
      outline: 2px solid var(--simple-accent) !important;
      outline-offset: 4px;
      border-radius: 4px;
    }
    #theme-simple button:active {
      background: var(--simple-line);
    }
    #theme-simple .simple-shell {
      width: calc(100% - 64px);
      max-width: 1120px;
      margin-inline: auto;
    }
    #theme-simple .simple-skip-link {
      position: fixed;
      top: -100px;
      left: 24px;
      z-index: 100;
      padding: 12px 20px;
      background: var(--simple-bg);
      border: 2px solid var(--simple-accent);
    }
    #theme-simple .simple-skip-link:focus {
      top: 12px;
    }
    #theme-simple .simple-header {
      position: relative;
      z-index: 20;
      border-bottom: 1px solid var(--simple-line);
      background: var(--simple-bg);
    }
    #theme-simple .simple-header-inner {
      position: relative;
      min-height: 80px;
      padding-block: 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
    }
    #theme-simple .simple-brand {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
      flex-shrink: 0;
      max-width: 42%;
      font-size: 1.25rem;
      font-weight: 650;
      letter-spacing: -0.035em;
    }
    #theme-simple .simple-brand img {
      width: 44px;
      height: 44px;
      object-fit: contain;
      flex-shrink: 0;
      border-radius: 50%;
    }
    #theme-simple .simple-header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }
    #theme-simple .simple-action-label {
      display: none;
    }
    #theme-simple .simple-icon-button,
    #theme-simple .simple-social a {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      min-height: 44px;
      border-radius: 50%;
      color: var(--simple-muted);
      transition:
        color 160ms,
        background-color 160ms;
    }
    #theme-simple .simple-icon-button:hover,
    #theme-simple .simple-social a:hover {
      background: var(--simple-surface);
      color: var(--simple-accent);
    }
    #theme-simple .simple-icon-button svg {
      width: 20px;
      height: 20px;
    }
    #theme-simple .simple-social > div {
      display: flex;
      flex-wrap: wrap;
      gap: 0;
    }
    #theme-simple .simple-social i {
      transform: none;
      font-size: 1rem;
    }
    #theme-simple .simple-nav {
      flex: 1;
      min-width: 0;
    }
    #theme-simple .simple-nav-inner {
      min-height: 44px;
      display: flex;
      gap: 8px;
      align-items: center;
      justify-content: flex-end;
    }
    #theme-simple .simple-menu {
      flex: 1;
      min-width: 0;
    }
    #theme-simple .simple-menu-panel {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 24px;
    }
    #theme-simple .simple-menu-links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: flex-end;
      gap: 8px;
      list-style: none;
      margin: 0;
      padding: 0;
    }
    #theme-simple .simple-menu-toggle {
      display: none;
    }
    #theme-simple .simple-menu-item {
      position: relative;
    }
    #theme-simple .simple-search-page-link {
      display: none;
    }
    #theme-simple .simple-menu-link {
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 44px;
      padding: 8px 16px;
      font-size: 0.875rem;
      color: var(--simple-muted);
      border-radius: 8px;
    }
    #theme-simple .simple-menu-link i {
      font-size: 0.625rem;
    }
    #theme-simple .simple-menu-link:hover {
      background: var(--simple-surface);
      color: var(--simple-text);
    }
    #theme-simple .simple-menu-link[aria-current='page'],
    #theme-simple .simple-menu-link.is-active {
      color: var(--simple-text);
      font-weight: 650;
      text-decoration: underline;
      text-decoration-color: var(--simple-accent);
      text-decoration-thickness: 2px;
      text-underline-offset: 12px;
    }
    #theme-simple .simple-submenu {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      min-width: 176px;
      padding: 6px;
      list-style: none;
      background: var(--simple-bg);
      border: 1px solid var(--simple-line);
      border-radius: 12px;
      box-shadow: 0 12px 32px #00000012;
    }
    #theme-simple .simple-submenu a {
      display: block;
      min-height: 44px;
      padding: 10px 14px;
      border-radius: 6px;
      font-size: 0.875rem;
    }
    #theme-simple .simple-submenu a:hover,
    #theme-simple .simple-submenu a[aria-current='page'] {
      background: var(--simple-surface);
      color: var(--simple-accent);
    }
    #theme-simple .simple-nav-search {
      flex-shrink: 0;
    }
    #theme-simple .simple-search-panel {
      position: absolute;
      top: calc(100% + 8px);
      right: 0;
      width: min(480px, 100%);
      padding: 12px;
      background: var(--simple-bg);
      border: 1px solid var(--simple-line);
      border-radius: 12px;
      box-shadow: 0 12px 32px #00000012;
    }
    #theme-simple #simple-search {
      width: 100%;
      min-width: 0;
      height: 44px;
      padding: 8px 14px;
      border-radius: 8px;
      background: var(--simple-surface);
      font: inherit;
      color: var(--simple-text);
    }
    #theme-simple .simple-layout {
      display: flex;
      flex: 1;
      align-items: flex-start;
      gap: 64px;
      padding-block: 48px 72px;
    }
    #theme-simple #container-inner {
      min-width: 0;
      outline: none;
    }
    #theme-simple .simple-sidebar {
      width: 256px;
      flex: 0 0 256px;
      position: sticky;
      top: 32px;
      padding-top: 8px;
      color: var(--simple-muted);
      font-size: 0.875rem;
    }
    #theme-simple .simple-intro {
      padding-bottom: 28px;
    }
    #theme-simple .simple-intro-byline {
      color: var(--simple-muted);
      font-size: 0.8125rem;
      margin-bottom: 12px;
      letter-spacing: 0.02em;
    }
    #theme-simple .simple-intro h1 {
      font-size: clamp(1.875rem, 2.5vw, 2.5rem);
      line-height: 1.3;
      font-weight: 700;
      letter-spacing: -0.045em;
      margin-bottom: 16px;
    }
    #theme-simple .simple-intro > div {
      color: var(--simple-muted);
      font-size: 1rem;
    }
    #theme-simple .simple-topic-nav {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 24px;
      border-bottom: 1px solid var(--simple-line);
      padding-bottom: 8px;
    }
    #theme-simple .simple-topic-nav a {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-height: 44px;
      color: var(--simple-muted);
      font-size: 0.875rem;
    }
    #theme-simple .simple-topic-nav a[aria-current='page'] {
      color: var(--simple-text);
      font-weight: 600;
      text-decoration: underline;
      text-decoration-color: var(--simple-accent);
      text-underline-offset: 12px;
      text-decoration-thickness: 2px;
    }
    #theme-simple .simple-topic-nav a:hover {
      color: var(--simple-accent);
    }
    #theme-simple .simple-topic-nav span {
      font-size: 0.75rem;
      font-variant-numeric: tabular-nums;
    }
    #theme-simple .simple-section-heading {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding-bottom: 16px;
      border-bottom: 1px solid var(--simple-line);
    }
    #theme-simple .simple-section-heading h2 {
      font-size: 0.875rem;
      font-weight: 600;
    }
    #theme-simple .simple-section-heading span {
      color: var(--simple-muted);
      font-size: 0.8125rem;
    }
    #theme-simple .simple-post {
      padding: 30px 0 26px;
      border-bottom: 1px solid var(--simple-line);
    }
    #theme-simple .simple-post-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 16px;
      color: var(--simple-muted);
      font-size: 0.8125rem;
      margin-bottom: 12px;
    }
    #theme-simple .simple-post-meta a {
      min-height: 24px;
      display: inline-flex;
      align-items: center;
    }
    #theme-simple .simple-post-category {
      font-weight: 600;
      color: var(--simple-accent);
    }
    #theme-simple .simple-post h2 {
      font-size: clamp(1.375rem, 1.85vw, 1.625rem);
      line-height: 1.45;
      font-weight: 650;
      letter-spacing: -0.025em;
      margin: 0 0 12px;
    }
    #theme-simple .blog-item-title {
      color: var(--simple-text);
    }
    #theme-simple .blog-item-title:hover {
      color: var(--simple-accent);
    }
    #theme-simple .simple-post-icon {
      font-size: 0.8em;
      margin-right: 0.4em;
    }
    #theme-simple .simple-post-icon .notion-page-icon-inline {
      margin: 0;
    }
    #theme-simple .simple-post-summary {
      color: var(--simple-muted);
      font-size: 1rem;
      line-height: 1.85;
      margin-bottom: 12px;
    }
    #theme-simple .simple-post-bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px 20px;
    }
    #theme-simple .simple-read-link {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      min-height: 44px;
      color: var(--simple-accent);
      font-size: 0.875rem;
      font-weight: 500;
    }
    #theme-simple .simple-read-link:hover {
      text-decoration: underline;
    }
    #theme-simple .simple-post-tags {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 4px 14px;
      color: var(--simple-muted);
      font-size: 0.8125rem;
    }
    #theme-simple .simple-post-tags a {
      display: inline-flex;
      align-items: center;
      min-height: 32px;
    }
    #theme-simple .simple-post-cover {
      display: block;
      margin: 20px 0;
      border-radius: 12px;
      overflow: hidden;
    }
    #theme-simple .simple-post-cover img {
      max-height: 360px;
      object-fit: cover;
    }
    #theme-simple .simple-post-preview {
      max-height: 420px;
      overflow: auto;
    }
    #theme-simple .simple-discover {
      padding: 24px;
      background: var(--simple-surface);
      border-radius: 16px;
    }
    #theme-simple .simple-discover h2 {
      color: var(--simple-text);
      font-size: 1rem;
      font-weight: 650;
      margin-bottom: 6px;
    }
    #theme-simple .simple-discover p {
      font-size: 0.875rem;
      line-height: 1.85;
      margin-bottom: 16px;
    }
    #theme-simple .simple-sidebar-topics {
      border-top: 1px solid var(--simple-line);
      margin-top: 24px;
      padding-top: 20px;
    }
    #theme-simple .simple-sidebar-topics h3 {
      font-size: 0.8125rem;
      color: var(--simple-text);
      font-weight: 600;
      margin-bottom: 8px;
    }
    #theme-simple .simple-category-links a {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      min-height: 44px;
      color: var(--simple-text);
    }
    #theme-simple .simple-category-links a span:last-child {
      color: var(--simple-muted);
      font-size: 0.8125rem;
      font-variant-numeric: tabular-nums;
    }
    #theme-simple .simple-sidebar-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 2px 14px;
      margin-bottom: 8px;
    }
    #theme-simple .simple-sidebar-tags a {
      display: inline-flex;
      align-items: center;
      min-height: 36px;
      font-size: 0.8125rem;
    }
    #theme-simple #announcement-content {
      padding: 24px 4px;
      margin-top: 16px;
      border-top: 1px solid var(--simple-line);
    }
    #theme-simple #announcement-content .notion {
      font-size: 0.8125rem;
      color: var(--simple-muted);
    }
    #theme-simple #announcement-content .notion b {
      font-weight: 500;
    }
    #theme-simple .simple-page-heading {
      padding-bottom: 32px;
    }
    #theme-simple .simple-page-heading h1 {
      font-size: 2rem;
      font-weight: 700;
      line-height: 1.35;
      letter-spacing: -0.035em;
      margin-bottom: 12px;
    }
    #theme-simple .simple-page-heading p {
      color: var(--simple-muted);
    }
    #theme-simple .simple-search-field {
      display: flex;
      width: 100%;
      align-items: center;
      background: var(--simple-surface);
      border: 1px solid var(--simple-line);
      border-radius: 12px;
      padding: 4px;
    }
    #theme-simple .simple-search-field input {
      color: var(--simple-text);
      background: transparent;
      min-height: 44px;
      padding: 8px 12px;
      font-size: 1rem;
    }
    #theme-simple .simple-search-field button {
      flex-shrink: 0;
      width: 44px;
      min-height: 44px;
      color: var(--simple-muted);
      border-radius: 8px;
    }
    #theme-simple input::placeholder {
      color: var(--simple-muted);
      opacity: 1;
    }
    #theme-simple .simple-search-match {
      color: var(--simple-accent);
      text-decoration: underline;
      text-decoration-style: dotted;
    }
    #theme-simple .simple-article {
      max-width: 760px;
      margin-inline: auto;
    }
    #theme-simple .simple-article.is-wide {
      max-width: none;
    }
    #theme-simple .simple-article-header {
      border-bottom: 1px solid var(--simple-line);
      padding-bottom: 24px;
      margin-bottom: 28px;
    }
    #theme-simple .simple-article-location {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 4px 12px;
      color: var(--simple-muted);
      font-size: 0.875rem;
      margin-bottom: 16px;
    }
    #theme-simple .simple-back-link {
      display: flex;
      align-items: center;
      width: fit-content;
      min-height: 44px;
      color: var(--simple-muted);
      font-size: 0.875rem;
      gap: 8px;
    }
    #theme-simple .simple-article-category {
      color: var(--simple-accent);
      font-size: 0.875rem;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      min-height: 44px;
    }
    #theme-simple .simple-article h1 {
      font-size: clamp(1.875rem, 2.8vw, 2.5rem);
      line-height: 1.4;
      font-weight: 700;
      letter-spacing: -0.03em;
      margin-bottom: 20px;
      text-wrap: balance;
    }
    #theme-simple .simple-article-meta {
      color: var(--simple-muted);
      font-size: 0.8125rem;
      display: flex;
      flex-wrap: wrap;
      gap: 8px 20px;
      margin-bottom: 0;
    }
    #theme-simple .notion {
      --fg-color: var(--simple-text);
      --bg-color: var(--simple-bg);
      --bg-color-1: var(--simple-surface);
      margin-block: 0 !important;
      color: var(--simple-text);
      background: transparent;
    }
    #theme-simple #article-wrapper .notion {
      font-size: 1.0625rem;
      line-height: 1.85;
    }
    #theme-simple #article-wrapper .notion-page {
      padding: 0;
      width: 100%;
    }
    #theme-simple #article-wrapper .notion-text {
      padding-block: 6px;
    }
    #theme-simple #article-wrapper .notion-h {
      scroll-margin-top: 32px;
      line-height: 1.45;
      margin-top: 1.75em;
      margin-bottom: 0.65em;
      font-weight: 650;
      letter-spacing: -0.02em;
    }
    #theme-simple #article-wrapper .notion-h1 {
      font-size: 1.75rem;
    }
    #theme-simple #article-wrapper .notion-h2 {
      font-size: 1.5rem;
    }
    #theme-simple #article-wrapper .notion-h3 {
      font-size: 1.25rem;
    }
    #theme-simple #article-wrapper .notion-link {
      color: var(--simple-accent);
      opacity: 1;
      border-color: currentColor;
    }
    #theme-simple #article-wrapper .notion-quote {
      border-left: 3px solid var(--simple-accent);
      padding: 12px 20px;
      background: var(--simple-surface);
      border-radius: 0 8px 8px 0;
      font-size: 1.0625rem;
    }
    #theme-simple #article-wrapper .notion-code {
      border-radius: 12px;
      border: 1px solid var(--simple-line);
      font-size: 0.875rem;
      line-height: 1.75;
      max-width: 100%;
    }
    #theme-simple #article-wrapper .notion-code code,
    #theme-simple .notion-inline-code {
      font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;
    }
    #theme-simple #article-wrapper .notion-asset-wrapper {
      max-width: 100%;
    }
    #theme-simple #article-wrapper .notion-table {
      font-size: 0.9375rem;
    }
    #theme-simple #article-wrapper .notion-simple-table {
      font-size: 0.875rem;
    }
    #theme-simple #article-wrapper .notion-simple-table th,
    #theme-simple #article-wrapper .notion-simple-table td {
      font-size: inherit;
      padding: 0.571em;
    }
    #theme-simple .simple-catalog {
      margin-bottom: 28px;
    }
    #theme-simple .simple-catalog h2 {
      color: var(--simple-text);
      font-size: 0.875rem;
      font-weight: 600;
      margin-bottom: 16px;
    }
    #theme-simple .simple-catalog nav {
      max-height: min(60vh, 580px);
      overflow-y: auto;
    }
    #theme-simple .catalog-item {
      display: block;
      padding: 8px 12px;
      min-height: 36px;
      color: var(--simple-muted);
      border-left: 2px solid var(--simple-line);
      font-size: 0.8125rem;
      line-height: 1.5;
    }
    #theme-simple .catalog-item[aria-current='location'] {
      border-left-color: var(--simple-accent);
      color: var(--simple-accent);
      font-weight: 600;
      background: var(--simple-surface);
    }
    #theme-simple .simple-mobile-toc {
      display: none;
    }
    #theme-simple .simple-archive-group {
      margin-bottom: 40px;
    }
    #theme-simple .simple-archive-group h2 {
      font-size: 1.25rem;
      font-weight: 600;
      padding-block: 12px;
      border-bottom: 1px solid var(--simple-line);
      scroll-margin-top: 32px;
    }
    #theme-simple .simple-archive-group li > a {
      display: flex;
      align-items: baseline;
      gap: 24px;
      min-height: 56px;
      padding-block: 14px;
      border-bottom: 1px solid var(--simple-line);
    }
    #theme-simple .simple-archive-group time {
      color: var(--simple-muted);
      font-size: 0.8125rem;
      flex: 0 0 90px;
    }
    #theme-simple #category-list,
    #theme-simple #tags-list {
      gap: 12px;
    }
    #theme-simple .simple-taxonomy-link {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 18px 24px;
      min-height: 56px;
      border: 1px solid var(--simple-line);
      border-radius: 12px;
      gap: 20px;
    }
    #theme-simple .simple-category-count {
      color: var(--simple-muted);
      font-size: 0.875rem;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      gap: 16px;
    }
    #theme-simple .simple-category-copy {
      display: grid;
      gap: 6px;
    }
    #theme-simple .simple-category-copy strong {
      font-size: 1.125rem;
      font-weight: 600;
    }
    #theme-simple .simple-category-copy > span {
      color: var(--simple-muted);
      font-size: 0.875rem;
    }
    #theme-simple .simple-taxonomy-link:hover,
    #theme-simple .simple-tag-link:hover {
      background: var(--simple-surface);
    }
    #theme-simple .simple-tag-link {
      display: inline-flex;
      align-items: center;
      gap: 16px;
      min-height: 44px;
      padding: 8px 16px;
      border: 1px solid var(--simple-line);
      border-radius: 8px;
    }
    #theme-simple .simple-tag-link span {
      color: var(--simple-muted);
      font-size: 0.8125rem;
    }
    #theme-simple .simple-pagination {
      display: flex;
      justify-content: space-between;
      gap: 24px;
      padding-block: 24px;
    }
    #theme-simple .simple-pagination a {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      min-height: 44px;
      color: var(--simple-accent);
      font-size: 0.875rem;
      border: 0;
    }
    #theme-simple .simple-load-more {
      width: 100%;
      min-height: 48px;
      margin-top: 24px;
      border: 1px solid var(--simple-line);
      border-radius: 8px;
    }
    #theme-simple .simple-list-end {
      padding: 32px 0;
      text-align: center;
      font-size: 0.8125rem;
      color: var(--simple-muted);
    }
    #theme-simple .simple-article-around {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      padding: 20px 0;
    }
    #theme-simple .simple-article-around a {
      min-height: 44px;
      font-size: 1rem;
      padding: 20px;
      border-radius: 12px;
      background: var(--simple-surface);
      border: 1px solid var(--simple-line);
    }
    #theme-simple .simple-article-around strong {
      font-weight: 600;
    }
    #theme-simple .simple-article-around span {
      display: block;
      font-size: 0.8125rem;
      color: var(--simple-muted);
      margin-bottom: 8px;
    }
    #theme-simple .simple-footer {
      border-top: 1px solid var(--simple-line);
      background: var(--simple-surface);
      color: var(--simple-muted);
      font-size: 0.8125rem;
    }
    #theme-simple .simple-footer-inner {
      padding-block: 20px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      border-top: 1px solid var(--simple-line);
    }
    #theme-simple .simple-footer-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 32px;
      padding-block: 36px 28px;
    }
    #theme-simple .simple-footer-subscribe h2 {
      font-size: 1.25rem;
      line-height: 1.5;
      font-weight: 600;
      color: var(--simple-text);
      margin-bottom: 8px;
    }
    #theme-simple .simple-footer-subscribe p {
      font-size: 0.875rem;
      max-width: 34em;
    }
    #theme-simple .simple-footer-nav {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: 32px;
      flex-shrink: 0;
    }
    #theme-simple .simple-footer-nav a {
      min-height: 44px;
      display: flex;
      align-items: center;
      font-size: 0.875rem;
    }
    #theme-simple .simple-footer-credits {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 16px;
    }
    #theme-simple .simple-back-top {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: var(--simple-bg);
      color: var(--simple-muted);
      border: 1px solid var(--simple-line);
      box-shadow: 0 4px 16px #00000010;
    }
    #theme-simple .forbid-copy {
      user-select: none;
    }
    @media (max-width: 1023px) {
      #theme-simple .simple-header-inner {
        min-height: 76px;
        gap: 12px;
      }
      #theme-simple .simple-brand {
        font-size: 1.125rem;
        gap: 8px;
        max-width: calc(100% - 108px);
      }
      #theme-simple .simple-brand img {
        width: 36px;
        height: 36px;
      }
      #theme-simple .simple-menu {
        flex: 0 0 auto;
      }
      #theme-simple .simple-menu-toggle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        min-height: 44px;
        border-radius: 50%;
        color: var(--simple-muted);
      }
      #theme-simple .simple-menu-toggle:hover {
        background: var(--simple-surface);
        color: var(--simple-accent);
      }
      #theme-simple .simple-menu-panel {
        display: none;
        position: absolute;
        left: 0;
        right: 0;
        top: calc(100% + 8px);
        padding: 12px;
        max-height: calc(100dvh - 108px);
        overflow-y: auto;
        overscroll-behavior: contain;
        background: var(--simple-bg);
        border: 1px solid var(--simple-line);
        border-radius: 12px;
        box-shadow: 0 16px 24px #0000000d;
      }
      #theme-simple .simple-menu-panel.is-open {
        display: block;
      }
      #theme-simple .simple-menu-links {
        display: block;
      }
      #theme-simple .simple-menu-link {
        width: 100%;
        min-height: 48px;
      }
      #theme-simple .simple-menu-link[aria-current='page'],
      #theme-simple .simple-menu-link.is-active {
        text-underline-offset: 5px;
      }
      #theme-simple .simple-submenu {
        position: static;
        border: 0;
        box-shadow: none;
        background: var(--simple-surface);
        margin: 4px 0 8px 12px;
      }
      #theme-simple .simple-header-actions {
        flex-wrap: wrap;
        gap: 8px 16px;
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px solid var(--simple-line);
      }
      #theme-simple .simple-action-label {
        display: inline;
        font-size: 0.875rem;
      }
      #theme-simple .simple-appearance-button,
      #theme-simple .simple-social .simple-rss-link {
        width: auto;
        gap: 8px;
        padding-inline: 12px;
        border-radius: 8px;
      }
      #theme-simple .simple-layout {
        flex-direction: column;
        gap: 32px;
        max-width: 824px;
      }
      #theme-simple .simple-sidebar {
        position: static;
        width: 100%;
        flex-basis: auto;
      }
      #theme-simple .simple-desktop-toc {
        display: none;
      }
      #theme-simple .simple-mobile-toc {
        display: block;
        margin-bottom: 32px;
        border: 1px solid var(--simple-line);
        border-radius: 12px;
        padding: 4px 16px;
        background: var(--simple-surface);
      }
      #theme-simple .simple-mobile-toc summary {
        cursor: pointer;
        min-height: 44px;
        padding-block: 10px;
        font-size: 0.875rem;
        font-weight: 600;
      }
      #theme-simple .simple-mobile-toc .simple-catalog h2 {
        display: none;
      }
      #theme-simple .simple-mobile-toc .simple-catalog {
        margin-block: 12px;
      }
      #theme-simple .simple-mobile-toc .catalog-item {
        min-height: 44px;
      }
    }
    @media (max-width: 767px) {
      #theme-simple .simple-shell {
        width: calc(100% - 40px);
      }
      #theme-simple .simple-layout {
        padding-block: 28px 48px;
      }
      #theme-simple .simple-intro {
        padding-bottom: 28px;
      }
      #theme-simple .simple-post {
        padding-block: 20px;
      }
      #theme-simple .simple-post h2 {
        font-size: 1.375rem;
        margin-bottom: 8px;
      }
      #theme-simple .simple-post-meta a,
      #theme-simple .simple-post-tags a,
      #theme-simple .simple-sidebar-tags a {
        min-height: 44px;
      }
      #theme-simple .simple-post-meta {
        gap: 4px 16px;
        margin-bottom: 4px;
      }
      #theme-simple .simple-post-summary {
        font-size: 0.9375rem;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 3;
        overflow: hidden;
        margin-bottom: 8px;
      }
      #theme-simple .simple-article h1 {
        font-size: 1.875rem;
      }
      #theme-simple .simple-article-meta {
        gap: 8px 16px;
      }
      #theme-simple .simple-page-heading h1 {
        font-size: 1.75rem;
      }
      #theme-simple .simple-archive-group li > a {
        gap: 12px;
      }
      #theme-simple .simple-article-around {
        grid-template-columns: 1fr;
      }
      #theme-simple .simple-footer-inner {
        flex-direction: column;
        align-items: flex-start;
      }
      #theme-simple .simple-footer-top {
        flex-direction: column;
        gap: 20px;
      }
      #theme-simple .simple-footer-nav {
        width: 100%;
      }
      #theme-simple .simple-topic-nav {
        gap: 4px 16px;
      }
      #theme-simple .simple-taxonomy-link {
        padding: 16px;
      }
    }
    #theme-simple .simple-empty-state {
      padding: 28px;
      margin-block: 24px;
      color: var(--simple-muted);
      background: var(--simple-surface);
      border-radius: 12px;
    }
    #theme-simple .simple-empty-state h2 {
      color: var(--simple-text);
      font-weight: 600;
      font-size: 1.125rem;
      margin-bottom: 8px;
    }
    #theme-simple .simple-empty-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px 24px;
      margin-top: 16px;
    }
    #theme-simple .simple-not-found {
      padding-block: 40px 72px;
    }
    #theme-simple .simple-status-code {
      color: var(--simple-accent);
      font-size: 0.875rem;
      letter-spacing: 0.1em;
      margin-bottom: 16px;
    }
    #theme-simple .simple-not-found h1 {
      font-size: clamp(1.875rem, 3vw, 2.5rem);
      line-height: 1.4;
      font-weight: 700;
      margin-bottom: 16px;
    }
    #theme-simple .simple-not-found > p:not(.simple-status-code) {
      color: var(--simple-muted);
    }
    #theme-simple .simple-primary-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 44px;
      padding: 10px 20px;
      border-radius: 8px;
      background: var(--simple-text);
      color: var(--simple-bg);
      font-size: 0.875rem;
    }
    #theme-simple .simple-primary-link:hover {
      background: var(--simple-accent);
      color: var(--simple-bg);
    }
    #theme-simple .simple-search-suggestions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      margin-block: -8px 24px;
      font-size: 0.875rem;
    }
    #theme-simple .simple-search-suggestions > span {
      color: var(--simple-muted);
      margin-right: 8px;
    }
    #theme-simple .simple-search-suggestions a {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      padding: 8px 16px;
      border: 1px solid var(--simple-line);
      border-radius: 8px;
    }
    #theme-simple .simple-search-suggestions a:hover {
      background: var(--simple-surface);
    }
    #theme-simple .simple-reading-end {
      margin-top: 40px;
    }
    #theme-simple .simple-share-options {
      margin-top: 24px;
      color: var(--simple-muted);
      font-size: 0.875rem;
    }
    #theme-simple .simple-share-options summary {
      min-height: 44px;
      padding-block: 10px;
      width: fit-content;
      cursor: pointer;
    }
    #theme-simple .simple-share-options button {
      min-width: 44px;
      min-height: 44px;
    }
    #theme-simple .simple-share-options > div > div {
      width: 100%;
      min-width: 0;
      flex-wrap: wrap;
      justify-content: flex-start;
      gap: 8px;
    }
    #theme-simple .simple-article-tags {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px 16px;
      font-size: 0.875rem;
      color: var(--simple-muted);
      margin-bottom: 24px;
    }
    #theme-simple .simple-article-tags a {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      color: var(--simple-accent);
    }
    #theme-simple .simple-reading-next > .simple-section-heading {
      border-top: 1px solid var(--simple-line);
      border-bottom: 0;
      padding-block: 16px 0;
    }
    #theme-simple .simple-reading-next > .simple-section-heading a {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      gap: 8px;
      color: var(--simple-accent);
      font-size: 0.875rem;
    }
    #theme-simple .simple-related-posts {
      margin-block: 8px 24px;
    }
    #theme-simple .simple-related-posts h3 {
      font-weight: 600;
      font-size: 0.875rem;
      color: var(--simple-muted);
      margin-bottom: 12px;
    }
    #theme-simple .simple-related-posts a {
      display: flex;
      align-items: center;
      min-height: 44px;
      gap: 20px;
      justify-content: space-between;
      font-size: 0.875rem;
      padding-block: 12px;
      border-bottom: 1px solid var(--simple-line);
    }
    #theme-simple .simple-locked-article {
      padding: 64px 0;
    }
    #theme-simple .simple-locked-article input {
      background: var(--simple-surface);
      color: var(--simple-text);
      border: 1px solid var(--simple-line);
      min-height: 48px;
    }
    #theme-simple .simple-locked-article button {
      background: var(--simple-accent);
      color: var(--simple-bg);
      min-height: 48px;
    }
    #theme-simple #article-wrapper .notion-callout {
      background: var(--simple-surface);
      border: 1px solid var(--simple-line);
      box-shadow: none;
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      border-radius: 12px;
    }
    #theme-simple #article-wrapper .code-toolbar {
      background: #202329 !important;
      border: 1px solid var(--simple-line);
      box-shadow: none;
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }
    #theme-simple #article-wrapper .code-toolbar .notion-code,
    #theme-simple #article-wrapper .notion-code {
      background: #202329 !important;
      color: #f3f4f6 !important;
      text-shadow: none;
    }
    #theme-simple #article-wrapper .notion-code code {
      color: #f3f4f6 !important;
      text-shadow: none !important;
    }
    #theme-simple #article-wrapper .notion-code .token.comment,
    #theme-simple #article-wrapper .notion-code .token.prolog,
    #theme-simple #article-wrapper .notion-code .token.doctype,
    #theme-simple #article-wrapper .notion-code .token.cdata {
      color: #a8afba !important;
    }
    #theme-simple #article-wrapper .notion-code .token.keyword,
    #theme-simple #article-wrapper .notion-code .token.atrule {
      color: #c4b5fd !important;
    }
    #theme-simple #article-wrapper .notion-code .token.string,
    #theme-simple #article-wrapper .notion-code .token.attr-value {
      color: #a6d5ae !important;
    }
    #theme-simple #article-wrapper .notion-code .token.function,
    #theme-simple #article-wrapper .notion-code .token.class-name {
      color: #91b8ff !important;
    }
    #theme-simple #article-wrapper .notion-code .token.number,
    #theme-simple #article-wrapper .notion-code .token.boolean,
    #theme-simple #article-wrapper .notion-code .token.constant {
      color: #f3c78c !important;
    }
    #theme-simple #article-wrapper .notion-code .token.operator,
    #theme-simple #article-wrapper .notion-code .token.punctuation {
      color: #e1e4ea !important;
    }
    #theme-simple #article-wrapper .code-toolbar .toolbar-item > button {
      min-width: 44px;
      min-height: 32px;
    }
    @media (prefers-reduced-motion: reduce) {
      #theme-simple *,
      #theme-simple *::before,
      #theme-simple *::after {
        animation: none !important;
        transition: none !important;
        scroll-behavior: auto !important;
      }
    }
    @media (prefers-contrast: more) {
      #theme-simple {
        --simple-muted: #303640;
        --simple-line: #787f8b;
      }
      .dark #theme-simple {
        --simple-muted: #e1e4ea;
        --simple-line: #9da5b2;
      }
    }
    ${themeConsoleStyle('simple', CONFIG)}
  `}</style>
)

export { Style }
