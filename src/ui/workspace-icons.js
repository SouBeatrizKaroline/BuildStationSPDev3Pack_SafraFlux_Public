const shapes = {
  overview:
    '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  producers:
    '<path d="M20 4C10 2 3 7 5 14c2 7 14 6 15-10Z"/><path d="M4 21 15 10M10 15v-5M10 15h5"/>',
  lots: '<path d="m3 7 9-4 9 4-9 4-9-4Z M3 7v10l9 4 9-4V7M12 11v10"/>',
  invoices: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z M9 8h6M9 12h6"/>',
  split:
    '<circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v5H5v5M12 12h7v5"/>',
  "producer-statements":
    '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="m8 9 2 2 5-5M8 16h8"/>',
  wallets:
    '<rect x="3" y="5" width="18" height="15" rx="3"/><path d="M3 8h18M21 12h-5v4h5"/><circle cx="17" cy="14" r=".5"/>',
  "private-payouts":
    '<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="M8 12h8m-3-3 3 3-3 3"/>',
  history: '<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6M12 7v5l4 2"/>',
  integrations: '<path d="M8 4v5M16 4v5M6 9h12v3a6 6 0 0 1-12 0V9ZM12 18v4"/>',
  settings:
    '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="9" cy="18" r="2"/>',
  registration: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
  "account-security":
    '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
};
export function workspaceIcon(name) {
  return `<svg class="workspace-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${shapes[name] || shapes.overview}</svg>`;
}
