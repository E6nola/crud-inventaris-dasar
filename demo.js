const SEED_INVENTORY = [
  { code: 'ATK001', name: 'Pulpen Pilot', category: 'Alat Tulis', unit: 'pcs', buyPrice: 2000, sellPrice: 3500, qty: 100, date: '2026-03-01', notes: 'Alat tulis kantor', photo: 'upload/image_2026-03-11_094239280.png' },
  { code: 'ATK002', name: 'Pensil', category: 'Alat Tulis', unit: 'pcs', buyPrice: 1500, sellPrice: 2500, qty: 120, date: '2026-03-01', notes: 'Alat tulis', photo: 'upload/image_2026-03-11_094302301.png' },
  { code: 'ATK003', name: 'Buku Tulis', category: 'Kertas & Arsip', unit: 'pcs', buyPrice: 5000, sellPrice: 8000, qty: 80, date: '2026-03-02', notes: 'Buku catatan', photo: 'upload/image_2026-03-11_094340155.png' },
  { code: 'ATK004', name: 'Penghapus', category: 'Alat Tulis', unit: 'pcs', buyPrice: 1000, sellPrice: 2000, qty: 90, date: '2026-03-02', notes: 'Penghapus pensil', photo: 'upload/image_2026-03-11_094354296.png' },
  { code: 'ATK005', name: 'Penggaris', category: 'Perlengkapan Kantor', unit: 'pcs', buyPrice: 2500, sellPrice: 4000, qty: 60, date: '2026-03-02', notes: 'Penggaris plastik', photo: 'upload/image_2026-03-11_094425766.png' },
  { code: 'ATK006', name: 'Spidol Hitam', category: 'Alat Tulis', unit: 'pcs', buyPrice: 4000, sellPrice: 6500, qty: 50, date: '2026-03-03', notes: 'Spidol papan', photo: 'upload/image_2026-03-11_094506425.png' },
  { code: 'ATK007', name: 'Spidol Warna', category: 'Alat Tulis', unit: 'set', buyPrice: 12000, sellPrice: 18000, qty: 25, date: '2026-03-03', notes: 'Spidol warna', photo: 'upload/image_2026-03-11_094539169.png' },
  { code: 'ATK008', name: 'Stabilo', category: 'Alat Tulis', unit: 'pcs', buyPrice: 4500, sellPrice: 7000, qty: 40, date: '2026-03-03', notes: 'Penanda teks', photo: 'upload/image_2026-03-11_094602599.png' },
  { code: 'ATK009', name: 'Stapler', category: 'Perekat & Pemotong', unit: 'pcs', buyPrice: 15000, sellPrice: 22000, qty: 20, date: '2026-03-04', notes: 'Alat penjepit kertas', photo: 'upload/image_2026-03-11_094627352.png' },
  { code: 'ATK010', name: 'Isi Stapler', category: 'Perekat & Pemotong', unit: 'box', buyPrice: 5000, sellPrice: 8000, qty: 35, date: '2026-03-04', notes: 'Isi stapler', photo: 'upload/image_2026-03-11_094710283.png' },
  { code: 'ATK011', name: 'Gunting', category: 'Perekat & Pemotong', unit: 'pcs', buyPrice: 8000, sellPrice: 12000, qty: 8, date: '2026-03-04', notes: 'Gunting kertas (stok menipis)', photo: 'upload/image_2026-03-11_094830511.png' },
  { code: 'ATK012', name: 'Lem Kertas', category: 'Perekat & Pemotong', unit: 'pcs', buyPrice: 3000, sellPrice: 5000, qty: 45, date: '2026-03-05', notes: 'Lem cair', photo: 'upload/image_2026-03-11_094848203.png' },
  { code: 'ATK013', name: 'Map Plastik', category: 'Kertas & Arsip', unit: 'pcs', buyPrice: 2500, sellPrice: 4000, qty: 70, date: '2026-03-05', notes: 'Map dokumen', photo: 'upload/image_2026-03-11_094912734.png' },
  { code: 'ATK014', name: 'Map Kertas', category: 'Kertas & Arsip', unit: 'pcs', buyPrice: 2000, sellPrice: 3500, qty: 65, date: '2026-03-05', notes: 'Map arsip', photo: 'upload/image_2026-03-11_094938968.png' },
  { code: 'ATK015', name: 'Binder Clip', category: 'Perekat & Pemotong', unit: 'box', buyPrice: 7000, sellPrice: 11000, qty: 30, date: '2026-03-06', notes: 'Penjepit dokumen', photo: 'upload/image_2026-03-11_094957583.png' },
  { code: 'ATK016', name: 'Kertas HVS', category: 'Kertas & Arsip', unit: 'rim', buyPrice: 45000, sellPrice: 55000, qty: 22, date: '2026-03-06', notes: 'Kertas printer', photo: 'upload/image_2026-03-11_095032454.png' },
  { code: 'ATK017', name: 'Kertas HVS Sedang', category: 'Kertas & Arsip', unit: 'rim', buyPrice: 50000, sellPrice: 60000, qty: 0, date: '2026-03-06', notes: 'Kertas dokumen (perlu restock)', photo: 'upload/image_2026-03-11_095132199.png' },
  { code: 'ATK018', name: 'Lakban', category: 'Perekat & Pemotong', unit: 'pcs', buyPrice: 6000, sellPrice: 9000, qty: 28, date: '2026-03-07', notes: 'Lakban bening', photo: 'upload/image_2026-03-11_095147440.png' },
  { code: 'ATK019', name: 'Tipex', category: 'Alat Tulis', unit: 'pcs', buyPrice: 3500, sellPrice: 6000, qty: 32, date: '2026-03-07', notes: 'Penghapus tinta', photo: 'upload/image_2026-03-11_095203004.png' },
  { code: 'ATK020', name: 'Tempat Pensil', category: 'Perlengkapan Kantor', unit: 'pcs', buyPrice: 12000, sellPrice: 18000, qty: 6, date: '2026-03-07', notes: 'Tempat alat tulis', photo: 'upload/image_2026-03-11_095226851.png' }
];

const STORAGE_KEY = 'crud_inventaris_dasar_demo_v1';

const state = {
  items: loadItems(),
  search: '',
  category: 'All',
  health: 'All'
};

function loadItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Fallback to seed data
  }
  const cloned = SEED_INVENTORY.map((i) => ({ ...i }));
  saveItems(cloned);
  return cloned;
}

function saveItems(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore quota issues
  }
}

function formatRupiah(amount) {
  return 'Rp ' + Number(amount || 0).toLocaleString('id-ID');
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.add('hidden'), 2400);
}

function getStockHealth(qty) {
  const n = Number(qty || 0);
  if (n <= 0) return { label: 'Out of Stock', key: 'out' };
  if (n <= 15) return { label: 'Low Stock', key: 'low' };
  return { label: 'In Stock', key: 'in' };
}

function getFilteredItems() {
  const q = state.search.trim().toLowerCase();
  return state.items.filter((item) => {
    const health = getStockHealth(item.qty).label;
    const matchCat = state.category === 'All' || item.category === state.category;
    const matchHealth = state.health === 'All' || health === state.health;
    const matchSearch =
      !q || `${item.code} ${item.name} ${item.category} ${item.notes}`.toLowerCase().includes(q);
    return matchCat && matchHealth && matchSearch;
  });
}

function syncCategoryOptions() {
  const select = document.getElementById('categoryFilter');
  const cats = Array.from(new Set(state.items.map((i) => i.category))).sort();
  const prev = state.category;
  select.innerHTML =
    '<option value="All">Semua Kategori</option>' +
    cats.map((c) => `<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join('');
  if (cats.includes(prev)) select.value = prev;
  else {
    state.category = 'All';
    select.value = 'All';
  }
}

function renderKPIs(filteredCount) {
  const totalSku = state.items.length;
  const totalUnits = state.items.reduce((sum, i) => sum + Number(i.qty || 0), 0);
  const totalCapital = state.items.reduce((sum, i) => sum + Number(i.buyPrice || 0) * Number(i.qty || 0), 0);
  const totalRetail = state.items.reduce((sum, i) => sum + Number(i.sellPrice || 0) * Number(i.qty || 0), 0);
  const lowCount = state.items.filter((i) => getStockHealth(i.qty).key === 'low').length;
  const outCount = state.items.filter((i) => getStockHealth(i.qty).key === 'out').length;

  document.getElementById('kpiTotalSku').textContent = String(totalSku);
  document.getElementById('kpiShownSku').textContent = `${filteredCount} ditampilkan`;
  document.getElementById('kpiTotalUnits').textContent = totalUnits.toLocaleString('id-ID');
  document.getElementById('kpiTotalValue').textContent = formatRupiah(totalCapital);
  document.getElementById('kpiRetailValue').textContent = `Potensi jual ${formatRupiah(totalRetail)}`;
  document.getElementById('kpiAlerts').textContent = String(lowCount + outCount);
  document.getElementById('kpiAlertBreakdown').textContent = `${lowCount} menipis · ${outCount} habis`;
}

function renderTable() {
  syncCategoryOptions();
  const filtered = getFilteredItems();
  renderKPIs(filtered.length);

  const tbody = document.getElementById('inventoryBody');
  const empty = document.getElementById('emptyInventory');

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  tbody.innerHTML = filtered
    .map((item) => {
      const health = getStockHealth(item.qty);
      const preview = item.photo
        ? `<img src="${escapeHTML(item.photo)}" alt="${escapeHTML(item.name)}" class="sku-thumb">`
        : `<span class="sku-badge">${escapeHTML(item.code.slice(0, 4))}</span>`;

      return `
        <tr>
          <td>${preview}</td>
          <td>
            <span class="sku-code">${escapeHTML(item.code)}</span>
            <div><strong>${escapeHTML(item.name)}</strong></div>
            <div class="sku-desc">${escapeHTML(item.notes || '-')}</div>
          </td>
          <td><span class="cat-chip">${escapeHTML(item.category)}</span></td>
          <td class="mono">
            <div>${formatRupiah(item.buyPrice)}</div>
            <div style="font-size:0.75rem;color:#52525b;">Jual ${formatRupiah(item.sellPrice)}</div>
          </td>
          <td>
            <div class="qty-control">
              <button type="button" class="qty-btn" data-qty-code="${escapeHTML(item.code)}" data-delta="-1" aria-label="Kurangi stok ${escapeHTML(item.name)}">-</button>
              <span class="qty-val">${item.qty}</span>
              <button type="button" class="qty-btn" data-qty-code="${escapeHTML(item.code)}" data-delta="1" aria-label="Tambah stok ${escapeHTML(item.name)}">+</button>
              <span class="mono" style="font-size:0.74rem;color:#52525b;">${escapeHTML(item.unit)}</span>
            </div>
          </td>
          <td><span class="health-pill health-pill--${health.key}">${health.label}</span></td>
          <td class="mono" style="font-size:0.78rem;">${escapeHTML(item.date)}</td>
          <td>
            <div class="row-actions">
              <button type="button" class="act-btn" data-edit-code="${escapeHTML(item.code)}">Edit</button>
              <button type="button" class="act-btn act-btn--del" data-delete-code="${escapeHTML(item.code)}">Hapus</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join('');
}

function openSkuModal(item = null) {
  document.getElementById('skuModalTitle').textContent = item ? `Edit SKU ${item.code}` : 'Tambah SKU Barang';
  document.getElementById('editOriginalCode').value = item ? item.code : '';
  document.getElementById('skuCode').value = item ? item.code : `ATK${String(state.items.length + 1).padStart(3, '0')}`;
  document.getElementById('skuCategory').value = item ? item.category : 'Alat Tulis';
  document.getElementById('skuName').value = item ? item.name : '';
  document.getElementById('skuUnit').value = item ? item.unit : 'pcs';
  document.getElementById('skuBuyPrice').value = item ? item.buyPrice : 5000;
  document.getElementById('skuSellPrice').value = item ? item.sellPrice : 8000;
  document.getElementById('skuQty').value = item ? item.qty : 10;
  document.getElementById('skuDate').value = item ? item.date : new Date().toISOString().slice(0, 10);
  document.getElementById('skuPhoto').value = item ? item.photo : '';
  document.getElementById('skuNotes').value = item ? item.notes : '';
  document.getElementById('skuModal').classList.remove('hidden');
}

function closeSkuModal() {
  document.getElementById('skuModal').classList.add('hidden');
}

function exportCSV() {
  const headers = ['Kode', 'Nama', 'Kategori', 'Satuan', 'Harga Beli', 'Harga Jual', 'Stok', 'Status', 'Tanggal Masuk', 'Keterangan'];
  const rows = state.items.map((i) =>
    [i.code, i.name, i.category, i.unit, i.buyPrice, i.sellPrice, i.qty, getStockHealth(i.qty).label, i.date, i.notes]
      .map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`)
      .join(',')
  );
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'inventaris-gudang-atk.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('CSV inventaris SKU berhasil diunduh.');
}

function initEvents() {
  document.getElementById('skuSearch').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderTable();
  });

  document.getElementById('categoryFilter').addEventListener('change', (e) => {
    state.category = e.target.value;
    renderTable();
  });

  document.querySelectorAll('.health-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.health-btn').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      state.health = btn.dataset.health;
      renderTable();
    });
  });

  document.getElementById('clearFiltersBtn').addEventListener('click', () => {
    state.search = '';
    state.category = 'All';
    state.health = 'All';
    document.getElementById('skuSearch').value = '';
    document.getElementById('categoryFilter').value = 'All';
    document.querySelectorAll('.health-btn').forEach((b) => {
      const active = b.dataset.health === 'All';
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderTable();
  });

  document.addEventListener('click', (e) => {
    const qtyBtn = e.target.closest('[data-qty-code]');
    if (qtyBtn) {
      const code = qtyBtn.dataset.qtyCode;
      const delta = Number(qtyBtn.dataset.delta);
      state.items = state.items.map((item) =>
        item.code === code ? { ...item, qty: Math.max(0, Number(item.qty) + delta) } : item
      );
      saveItems(state.items);
      renderTable();
      return;
    }

    const editBtn = e.target.closest('[data-edit-code]');
    if (editBtn) {
      const item = state.items.find((i) => i.code === editBtn.dataset.editCode);
      if (item) openSkuModal(item);
      return;
    }

    const delBtn = e.target.closest('[data-delete-code]');
    if (delBtn) {
      const code = delBtn.dataset.deleteCode;
      state.items = state.items.filter((i) => i.code !== code);
      saveItems(state.items);
      renderTable();
      showToast(`SKU ${code} dihapus.`);
    }
  });

  document.getElementById('openAddModalBtn').addEventListener('click', () => openSkuModal());
  document.getElementById('closeModalBtn').addEventListener('click', closeSkuModal);
  document.getElementById('cancelModalBtn').addEventListener('click', closeSkuModal);
  document.getElementById('skuModal').addEventListener('click', (e) => {
    if (e.target.id === 'skuModal') closeSkuModal();
  });

  document.getElementById('skuForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const originalCode = document.getElementById('editOriginalCode').value.trim();
    const entry = {
      code: document.getElementById('skuCode').value.trim().toUpperCase(),
      category: document.getElementById('skuCategory').value,
      name: document.getElementById('skuName').value.trim(),
      unit: document.getElementById('skuUnit').value.trim() || 'pcs',
      buyPrice: Math.max(0, Number(document.getElementById('skuBuyPrice').value || 0)),
      sellPrice: Math.max(0, Number(document.getElementById('skuSellPrice').value || 0)),
      qty: Math.max(0, Number(document.getElementById('skuQty').value || 0)),
      date: document.getElementById('skuDate').value,
      photo: document.getElementById('skuPhoto').value.trim(),
      notes: document.getElementById('skuNotes').value.trim()
    };

    if (!entry.code || !entry.name) return;

    if (originalCode) {
      state.items = state.items.map((item) => (item.code === originalCode ? entry : item));
      showToast(`SKU ${entry.code} diperbarui.`);
    } else {
      if (state.items.some((i) => i.code === entry.code)) {
        showToast(`Kode ${entry.code} sudah ada, gunakan kode unik.`);
        return;
      }
      state.items = [entry, ...state.items];
      showToast(`SKU ${entry.code} ditambahkan.`);
    }

    saveItems(state.items);
    closeSkuModal();
    renderTable();
  });

  document.getElementById('resetDemoBtn').addEventListener('click', () => {
    state.items = SEED_INVENTORY.map((i) => ({ ...i }));
    saveItems(state.items);
    renderTable();
    showToast('Data inventaris demo dikembalikan ke dataset awal.');
  });

  document.getElementById('exportCsvBtn').addEventListener('click', exportCSV);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSkuModal();
  });
}

renderTable();
initEvents();
