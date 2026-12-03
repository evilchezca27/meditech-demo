document.addEventListener('DOMContentLoaded', () => {
  const samplesStorageKey = 'meditech-demo-samples-v1';
  const catalogsStorageKey = 'meditech-demo-catalogs-v1';

  const demoRoleLabels = {
    administrator: 'Administrador · Adm. / Finanzas',
    operator: 'Operador · Almacén',
    logistics: 'Logística · Recojo y Lavado',
    chief: 'Jefatura'
  };

  let currentRole = 'operator';
  try {
    currentRole = sessionStorage.getItem('meditech-demo-role') || localStorage.getItem('meditech-demo-role') || 'operator';
  } catch (e) {
    currentRole = 'operator';
  }
  if (!['administrator', 'operator', 'logistics', 'chief'].includes(currentRole)) currentRole = 'operator';
  const canEdit = currentRole !== 'chief';

  const activeRoleBadge = document.getElementById('active-role');
  if (activeRoleBadge) activeRoleBadge.textContent = `${demoRoleLabels[currentRole]} · demo`;

  // Catálogos compartidos
  let institutions = [
    { name: 'Hospital Guillermo Almenara', type: 'Hospital' },
    { name: 'Clínica Demo Norte', type: 'Clínica' },
    { name: 'Hospital Demo Sur', type: 'Hospital' },
    { name: 'Clínica Demo Este', type: 'Clínica' }
  ];
  let instrumentists = ['Instrumentista A', 'Instrumentista B', 'Instrumentista C'];
  let drivers = ['Conductor A', 'Conductor B', 'Conductor C'];

  function loadCatalogs() {
    try {
      const saved = JSON.parse(localStorage.getItem(catalogsStorageKey) || 'null');
      if (Array.isArray(saved?.institutions) && saved.institutions.length) {
        institutions = saved.institutions;
        if (!institutions.some((i) => i.name.toLowerCase().includes('almenara'))) {
          institutions.unshift({ name: 'Hospital Guillermo Almenara', type: 'Hospital' });
        }
      }
      if (Array.isArray(saved?.instrumentists)) instrumentists = saved.instrumentists;
      if (Array.isArray(saved?.drivers)) drivers = saved.drivers;
    } catch (e) { /* Usar base */ }
  }

  function saveCatalogs() {
    try {
      localStorage.setItem(catalogsStorageKey, JSON.stringify({ institutions, instrumentists, drivers }));
    } catch (e) { /* Ignorar */ }
  }

  // Datos iniciales basados en el flujo real
  const defaultSamplesState = {
    deliveries: [
      {
        id: 'del-1',
        batchLabel: '1era Entrega',
        batchDate: '2026-02-14',
        date: '2026-02-13',
        guideCode: '002-2026-0040',
        orderNumber: 'MUESTRAS',
        patient: 'HOSPITAL ALMENARA',
        institution: 'Hospital Guillermo Almenara',
        doctor: '',
        materialDetail: 'MUESTRAS:\n(4) CLAVO DE TIBIA EXPERT 10X375\n(16) TORNILLO BLOQUEADO 4.3X75\n(4) TAPON DE CIERRE',
        houseOwner: 'Jhoel Bermudez',
        status: 'Pendiente',
        driver: 'Conductor A',
        consumed: 'NO',
        surgeryDate: '',
        remissionGuide: '',
        extraNotes: 'Muestras tapones retirados de los clavos',
        purchaseOrder: '4505328495',
        amount: '',
        invoiceNumber: 'F001-00002544'
      },
      {
        id: 'del-2',
        batchLabel: '2da Entrega',
        batchDate: '2026-03-18',
        date: '2026-03-17',
        guideCode: '002-2026-0098',
        orderNumber: 'N/P',
        patient: 'HOS. ALMENARA',
        institution: 'Hospital Guillermo Almenara',
        doctor: '',
        materialDetail: 'MUESTRAS:\n(5) CLAVO INTRAMEDULAR FEMORAL EXPERT 10X440R\n(20) TORNILLO 4.7X32MM\n(5) GUIAS ROSCADAS 2.5MM\n(5) TAPONES DE CIERRE',
        houseOwner: 'Jhoel Bermudez',
        status: 'Entregado',
        driver: 'Conductor B',
        consumed: 'NO',
        surgeryDate: '',
        remissionGuide: '',
        extraNotes: 'Muestras tapones retirados de los clavos',
        purchaseOrder: '4505328692',
        amount: '',
        invoiceNumber: 'F001-00002597'
      }
    ],
    attentions: [
      {
        id: 'att-1',
        itemNumber: 2,
        attentionDate: '2026-02-17',
        transferNote: '002-2026-0062',
        institution: 'Hospital Guillermo Almenara',
        patient: 'SEMINARIO COVEÑAS ENRIQUE',
        doctor: 'DR. PANEZ',
        requestedMaterial: 'SET DE CLAVO DE TIBIA EXPERT',
        sapCode: '020400163',
        purchaseOrder: 'OC 4505328496',
        consumedDetail: '(1) CLAVO DE TIBIA EXPERT 10X315\n(1) TORNILLO BLOQUEADO 4.3X30\n(1) TORNILLO BLOQUEADO 4.3X40\n(1) TORNILLO BLOQUEADO 4.3X45\n(1) BROCA Ø4.0\n(1) AGUJA GUIA 3.0',
        surgeryDate: '2026-02-19',
        surgeryTime: '14:00',
        needsPickup: 'SI',
        pickupDetail: '(1) CLAVO DE TIBIA EXPERT 10X375\n(4) TORNILLO BLOQUEADO 4.3X75\n(1) TAPON DE CIERRE'
      },
      {
        id: 'att-2',
        itemNumber: 4,
        attentionDate: '2026-02-26',
        transferNote: '002-2026-0097',
        institution: 'Hospital Guillermo Almenara',
        patient: 'MAYHUA NOA EMILIO',
        doctor: 'DR. JAN BECERRA',
        requestedMaterial: 'SET DE CLAVO DE TIBIA EXPERT',
        sapCode: '020400163',
        purchaseOrder: 'OC 4505328496',
        consumedDetail: '(1) CLAVO DE TIBIA EXPERT 9X300\n(3) TORNILLO BLOQUEADO 4.3X35\n(2) TORNILLO BLOQUEADO 4.3X40\n(1) AGUJA GUIA 2.5\n(1) TAPON DE CIERRE',
        surgeryDate: '2026-02-27',
        surgeryTime: '10:00',
        needsPickup: 'SI',
        pickupDetail: '(1) CLAVO DE TIBIA EXPERT 10X375\n(4) TORNILLO BLOQUEADO 4.3X75\n(1) TAPON DE CIERRE'
      }
    ],
    pickups: [
      {
        id: 'sp-1',
        pickupLabel: '1er Recojo de Muestras',
        institution: 'Hospital Guillermo Almenara',
        pickupDate: '2026-03-13',
        pickupTime: '09:00',
        driver: 'Conductor A',
        patients: [
          'MAYHUA NOA EMILIO',
          'ROSALES HUERTA BRANT',
          'PIANTO MENDOZA JORGE',
          'SEMINARIO COVEÑAS ENRIQUE',
          'DIEGO SALAZAR ADRIANA'
        ],
        processes: [
          {
            processNumber: '4505328380',
            sapCode: '020400165',
            itemsText: 'CLAVO INTRAMEDULAR DE TIBIA EXPERT - 11MM X 375MM (04 UND)\nTORNILLO DE BLOQUEO CLAVO TIBIALES 4.3MM X 80MM (16 UND)\nTAPON DE CIERRE (4 UND)'
          },
          {
            processNumber: '4505328477',
            sapCode: '020400159',
            itemsText: 'CLAVO INTRAMEDULAR FEMORAL EXPERT - 10MM X 300MM (01 UND)\nTORNILLO DE BLOQUEO CLAVO FEMORALES 4.7MM X 84MM (04 UND)\nTAPON DE CIERRE (01 UND)\nGUIA ROSCADA 2.5MM (01 UND)'
          }
        ],
        photos: []
      }
    ]
  };

  let state = defaultSamplesState;
  try {
    const saved = JSON.parse(localStorage.getItem(samplesStorageKey) || 'null');
    if (saved && Array.isArray(saved.deliveries) && Array.isArray(saved.attentions) && Array.isArray(saved.pickups)) {
      state = saved;
    }
  } catch (e) {
    state = defaultSamplesState;
  }

  function saveState() {
    try {
      localStorage.setItem(samplesStorageKey, JSON.stringify(state));
    } catch (e) {
      showFeedback('Límite de almacenamiento alcanzado al guardar fotos. Usa imágenes más ligeras.');
    }
  }

  let activeTab = 'deliveries';
  let editingId = null;
  let draftPickupPatients = [];
  let draftPickupProcesses = [];
  let draftPickupPhotos = [];

  const institutionFilter = document.getElementById('institution-filter');
  const searchInput = document.getElementById('search-input');
  const primaryActionBtn = document.getElementById('primary-action-button');
  const feedbackEl = document.getElementById('samples-feedback');

  function showFeedback(msg) {
    feedbackEl.textContent = msg;
    feedbackEl.hidden = false;
    setTimeout(() => { feedbackEl.hidden = true; }, 4500);
  }

  function formatDisplayDate(iso) {
    if (!iso) return '—';
    const parts = String(iso).split('-');
    return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : iso;
  }

  function statusPill(status) {
    const s = String(status || '').toLowerCase();
    let cls = 'blue';
    if (s.includes('pendiente')) cls = 'red';
    else if (s.includes('entregado') || s === 'si' || s === 'sí') cls = 'green';
    else if (s.includes('parcial')) cls = 'amber';
    return `<span class="status-pill ${cls}">${status || '—'}</span>`;
  }

  function populateSelects() {
    loadCatalogs();
    const currentFilter = institutionFilter.value;
    institutionFilter.replaceChildren(new Option('Todas las instituciones', 'all'));
    institutions.forEach((inst) => institutionFilter.add(new Option(inst.name, inst.name)));
    if ([...institutionFilter.options].some((o) => o.value === currentFilter)) {
      institutionFilter.value = currentFilter;
    }

    ['delivery-institution-select', 'attention-institution-select', 'pickup-institution-select'].forEach((id) => {
      const sel = document.getElementById(id);
      if (!sel) return;
      const val = sel.value;
      sel.replaceChildren(new Option('Seleccionar institución', ''));
      institutions.forEach((inst) => sel.add(new Option(inst.name, inst.name)));
      if (val) sel.value = val;
    });

    ['delivery-driver-select', 'pickup-driver-select'].forEach((id) => {
      const sel = document.getElementById(id);
      if (!sel) return;
      const val = sel.value;
      sel.replaceChildren(new Option('Seleccionar responsable', ''));
      drivers.forEach((d) => sel.add(new Option(d, d)));
      if (val) sel.value = val;
    });
  }

  function renderSummary() {
    const inst = institutionFilter.value;
    const matchInst = (row) => inst === 'all' || row.institution === inst;
    document.getElementById('stat-deliveries').textContent = String(state.deliveries.filter(matchInst).length);
    document.getElementById('stat-attentions').textContent = String(state.attentions.filter(matchInst).length);
    document.getElementById('stat-pickups').textContent = String(state.pickups.filter(matchInst).length);
  }

  function renderDeliveries() {
    const tbody = document.getElementById('deliveries-body');
    tbody.replaceChildren();
    const inst = institutionFilter.value;
    const q = searchInput.value.trim().toLowerCase();

    const filtered = state.deliveries.filter((d) => {
      const matchesInst = inst === 'all' || d.institution === inst;
      const text = `${d.batchLabel} ${d.guideCode} ${d.orderNumber} ${d.patient} ${d.institution} ${d.doctor} ${d.materialDetail} ${d.houseOwner} ${d.purchaseOrder} ${d.invoiceNumber}`.toLowerCase();
      return matchesInst && (!q || text.includes(q));
    });

    // Agrupar por tanda de entrega (1era entrega, 2da entrega...)
    const groups = new Map();
    filtered.forEach((item) => {
      const key = `${item.batchLabel || 'Entrega'} · ${formatDisplayDate(item.batchDate)}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    });

    groups.forEach((rows, groupTitle) => {
      const bannerTr = document.createElement('tr');
      const bannerTd = document.createElement('td');
      bannerTd.colSpan = 18;
      bannerTd.className = 'batch-banner';
      bannerTd.textContent = `${groupTitle} (${rows.length} ${rows.length === 1 ? 'registro' : 'registros'})`;
      bannerTr.append(bannerTd);
      tbody.append(bannerTr);

      rows.forEach((row) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${formatDisplayDate(row.date)}</td>
          <td><strong>${row.guideCode || '—'}</strong></td>
          <td>${row.orderNumber || '—'}</td>
          <td><strong>${row.patient || '—'}</strong></td>
          <td>${row.institution || '—'}</td>
          <td>${row.doctor || '—'}</td>
          <td class="multiline-cell">${row.materialDetail || '—'}</td>
          <td>${row.houseOwner || '—'}</td>
          <td>${statusPill(row.status)}</td>
          <td>${row.driver || '—'}</td>
          <td>${row.consumed || 'NO'}</td>
          <td>${formatDisplayDate(row.surgeryDate)}</td>
          <td>${row.remissionGuide || '—'}</td>
          <td>${row.extraNotes || '—'}</td>
          <td><strong>${row.purchaseOrder || '—'}</strong></td>
          <td>${row.amount || '—'}</td>
          <td>${row.invoiceNumber || '—'}</td>
          <td style="white-space:nowrap;"></td>
        `;
        const actionTd = tr.lastElementChild;
        if (canEdit) {
          const editBtn = document.createElement('button');
          editBtn.type = 'button';
          editBtn.className = 'table-action';
          editBtn.textContent = 'Editar';
          editBtn.addEventListener('click', () => openDeliveryDialog(row));

          const delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'table-action subtle';
          delBtn.style.marginLeft = '6px';
          delBtn.style.color = '#b91c1c';
          delBtn.textContent = 'Eliminar';
          delBtn.addEventListener('click', () => {
            if (!window.confirm('¿Eliminar esta entrega de muestra?')) return;
            state.deliveries = state.deliveries.filter((x) => x.id !== row.id);
            saveState();
            render();
          });
          actionTd.append(editBtn, delBtn);
        } else {
          actionTd.textContent = 'Solo lectura';
        }
        tbody.append(tr);
      });
    });

    document.getElementById('empty-state').hidden = filtered.length > 0;
    document.getElementById('result-count').textContent = `${filtered.length} ${filtered.length === 1 ? 'registro' : 'registros'}`;
  }

  function renderAttentions() {
    const tbody = document.getElementById('attentions-body');
    tbody.replaceChildren();
    const inst = institutionFilter.value;
    const q = searchInput.value.trim().toLowerCase();

    const filtered = state.attentions.filter((a) => {
      const matchesInst = inst === 'all' || a.institution === inst;
      const text = `${a.itemNumber} ${a.transferNote} ${a.institution} ${a.patient} ${a.doctor} ${a.requestedMaterial} ${a.sapCode} ${a.purchaseOrder} ${a.consumedDetail} ${a.pickupDetail}`.toLowerCase();
      return matchesInst && (!q || text.includes(q));
    });

    filtered.forEach((row) => {
      const tr = document.createElement('tr');
      const cxText = row.surgeryDate ? `${formatDisplayDate(row.surgeryDate)}${row.surgeryTime ? ` - ${row.surgeryTime}` : ''}` : '—';
      tr.innerHTML = `
        <td><strong>${row.itemNumber || '—'}</strong></td>
        <td>${formatDisplayDate(row.attentionDate)}</td>
        <td><strong>${row.transferNote || '—'}</strong></td>
        <td>${row.institution || '—'}</td>
        <td><strong>${row.patient || '—'}</strong></td>
        <td>${row.doctor || '—'}</td>
        <td>${row.requestedMaterial || '—'}</td>
        <td>${row.sapCode || '—'}</td>
        <td><strong>${row.purchaseOrder || '—'}</strong></td>
        <td class="multiline-cell">${row.consumedDetail || '—'}</td>
        <td style="white-space:nowrap;">${cxText}</td>
        <td>${statusPill(row.needsPickup === 'SI' ? 'SÍ' : 'NO')}</td>
        <td class="multiline-cell">${row.pickupDetail || '—'}</td>
        <td style="white-space:nowrap;"></td>
      `;
      const actionTd = tr.lastElementChild;
      if (canEdit) {
        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'table-action';
        editBtn.textContent = 'Editar';
        editBtn.addEventListener('click', () => openAttentionDialog(row));

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'table-action subtle';
        delBtn.style.marginLeft = '6px';
        delBtn.style.color = '#b91c1c';
        delBtn.textContent = 'Eliminar';
        delBtn.addEventListener('click', () => {
          if (!window.confirm('¿Eliminar esta atención?')) return;
          state.attentions = state.attentions.filter((x) => x.id !== row.id);
          saveState();
          render();
        });
        actionTd.append(editBtn, delBtn);
      } else {
        actionTd.textContent = 'Solo lectura';
      }
      tbody.append(tr);
    });

    document.getElementById('empty-state').hidden = filtered.length > 0;
    document.getElementById('result-count').textContent = `${filtered.length} ${filtered.length === 1 ? 'atención' : 'atenciones'}`;
  }

  function buildWhatsAppText(pickup) {
    const patientsText = (pickup.patients || []).length
      ? pickup.patients.join('\n')
      : 'Sin pacientes especificados';
    const processesText = (pickup.processes || []).map((p) => (
      `N° DE PROCESO : ${p.processNumber || '—'}\nCODIGO SAP : ${p.sapCode || '—'}\n${p.itemsText || ''}`
    )).join('\n\n');
    const dateStr = `${formatDisplayDate(pickup.pickupDate)}${pickup.pickupTime ? ` - ${pickup.pickupTime}` : ''}`;
    return `MUESTRAS REGRESADAS\nINSTITUCION : ${String(pickup.institution || '').toUpperCase()}\n\nPACIENTES :\n${patientsText}\n\nMATERIAL RECOGIDO :\n${processesText}\n\nFECHA DE RECOJO : ${dateStr}`;
  }

  function renderPickups() {
    const grid = document.getElementById('pickups-grid');
    grid.replaceChildren();
    const inst = institutionFilter.value;
    const q = searchInput.value.trim().toLowerCase();

    const filtered = state.pickups.filter((p) => {
      const matchesInst = inst === 'all' || p.institution === inst;
      const procText = (p.processes || []).map((pr) => `${pr.processNumber} ${pr.sapCode} ${pr.itemsText}`).join(' ');
      const text = `${p.pickupLabel} ${p.institution} ${(p.patients || []).join(' ')} ${procText}`.toLowerCase();
      return matchesInst && (!q || text.includes(q));
    });

    filtered.forEach((pickup) => {
      const card = document.createElement('article');
      card.className = 'sample-pickup-card';

      const header = document.createElement('div');
      header.className = 'sample-pickup-header';
      header.innerHTML = `
        <div>
          <span class="status-pill green">${pickup.pickupLabel || 'Recojo de muestras'}</span>
          <h3 style="margin:6px 0 2px; font-size:1.02rem;">${pickup.institution || '—'}</h3>
          <small style="color:#64748b;">Fecha: ${formatDisplayDate(pickup.pickupDate)} ${pickup.pickupTime ? `· ${pickup.pickupTime}` : ''} · Resp: ${pickup.driver || '—'}</small>
        </div>
      `;

      const patientsBox = document.createElement('div');
      patientsBox.className = 'sample-pickup-block';
      patientsBox.innerHTML = `<strong>Pacientes (${(pickup.patients || []).length}):</strong><div style="white-space:pre-line; color:#334155;">${(pickup.patients || []).join('\n') || '—'}</div>`;

      const processesBox = document.createElement('div');
      processesBox.className = 'sample-pickup-block';
      const procHtml = (pickup.processes || []).map((pr) => `
        <div style="margin-bottom:8px; padding-bottom:8px; border-bottom:1px dashed #cbd5e1;">
          <div><strong>N° Proceso (OC):</strong> ${pr.processNumber || '—'} · <strong>SAP:</strong> ${pr.sapCode || '—'}</div>
          <div style="white-space:pre-line; margin-top:4px; color:#1e293b;">${pr.itemsText || '—'}</div>
        </div>
      `).join('') || '<div>Sin material detallado</div>';
      processesBox.innerHTML = `<strong>Material recogido:</strong>${procHtml}`;

      const photosBox = document.createElement('div');
      if (pickup.photos?.length) {
        const title = document.createElement('strong');
        title.style.fontSize = '0.84rem';
        title.style.display = 'block';
        title.style.marginBottom = '6px';
        title.textContent = `Fotos de evidencia (${pickup.photos.length})`;
        const thumbs = document.createElement('div');
        thumbs.className = 'sample-pickup-photos';
        pickup.photos.forEach((ph) => {
          const link = document.createElement('a');
          link.href = ph.url;
          link.target = '_blank';
          link.rel = 'noopener';
          link.className = 'sample-photo-thumb';
          const img = document.createElement('img');
          img.src = ph.url;
          img.alt = ph.name || 'Evidencia de muestra';
          link.append(img);
          thumbs.append(link);
        });
        photosBox.append(title, thumbs);
      }

      const actionsRow = document.createElement('div');
      actionsRow.style.display = 'flex';
      actionsRow.style.gap = '8px';
      actionsRow.style.flexWrap = 'wrap';
      actionsRow.style.marginTop = 'auto';

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'secondary-button';
      copyBtn.style.fontSize = '0.82rem';
      copyBtn.textContent = 'Copiar reporte WhatsApp';
      copyBtn.addEventListener('click', async () => {
        const msg = buildWhatsAppText(pickup);
        try {
          await navigator.clipboard.writeText(msg);
          showFeedback('Texto del recojo copiado al portapapeles listo para pegar en WhatsApp.');
        } catch (err) {
          window.prompt('Copia el reporte de recojo:', msg);
        }
      });
      actionsRow.append(copyBtn);

      if (canEdit) {
        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'table-action';
        editBtn.textContent = 'Editar';
        editBtn.addEventListener('click', () => openSamplePickupDialog(pickup));

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'table-action subtle';
        delBtn.style.color = '#b91c1c';
        delBtn.textContent = 'Eliminar';
        delBtn.addEventListener('click', () => {
          if (!window.confirm(`¿Eliminar ${pickup.pickupLabel}?`)) return;
          state.pickups = state.pickups.filter((x) => x.id !== pickup.id);
          saveState();
          render();
        });
        actionsRow.append(editBtn, delBtn);
      }

      card.append(header, patientsBox, processesBox);
      if (pickup.photos?.length) card.append(photosBox);
      card.append(actionsRow);
      grid.append(card);
    });

    document.getElementById('empty-state').hidden = filtered.length > 0;
    document.getElementById('result-count').textContent = `${filtered.length} ${filtered.length === 1 ? 'recojo' : 'recojos'}`;
  }

  function render() {
    populateSelects();
    renderSummary();

    document.getElementById('view-deliveries').hidden = activeTab !== 'deliveries';
    document.getElementById('view-attentions').hidden = activeTab !== 'attentions';
    document.getElementById('view-pickups').hidden = activeTab !== 'pickups';

    primaryActionBtn.hidden = !canEdit;
    if (activeTab === 'deliveries') {
      document.getElementById('section-title').textContent = 'Entregas de muestras por tanda';
      document.getElementById('section-subtitle').textContent = 'Registro de stock de muestras dejado en hospitales y clínicas por entrega y Orden de Compra.';
      primaryActionBtn.innerHTML = '<span aria-hidden="true">＋</span> Nueva entrega de muestra';
      renderDeliveries();
    } else if (activeTab === 'attentions') {
      document.getElementById('section-title').textContent = 'Atenciones quirúrgicas con muestras';
      document.getElementById('section-subtitle').textContent = 'Registro post-cirugía por paciente, consumo real, Orden de Compra y detalle a recoger.';
      primaryActionBtn.innerHTML = '<span aria-hidden="true">＋</span> Registrar atención';
      renderAttentions();
    } else {
      document.getElementById('section-title').textContent = 'Recojos de muestras y evidencia';
      document.getElementById('section-subtitle').textContent = 'Comprobantes de devolución por tanda con pacientes, N° de Proceso/SAP, fotos y texto para WhatsApp.';
      primaryActionBtn.innerHTML = '<span aria-hidden="true">＋</span> Registrar recojo de muestras';
      renderPickups();
    }
  }

  // Cambio de pestañas
  document.querySelectorAll('.samples-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.samples-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      activeTab = tab.dataset.tab;
      render();
    });
  });

  primaryActionBtn.addEventListener('click', () => {
    if (!canEdit) return;
    if (activeTab === 'deliveries') openDeliveryDialog();
    else if (activeTab === 'attentions') openAttentionDialog();
    else openSamplePickupDialog();
  });

  // Modales: cerrar
  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.closeDialog)?.close();
    });
  });

  // Modal 1: Entregas
  const deliveryDialog = document.getElementById('delivery-dialog');
  const deliveryForm = document.getElementById('delivery-form');

  function openDeliveryDialog(row = null) {
    populateSelects();
    deliveryForm.reset();
    editingId = row?.id || null;
    document.getElementById('delivery-dialog-title').textContent = row ? 'Editar entrega de muestras' : 'Registrar entrega de muestras';
    if (row) {
      Object.entries(row).forEach(([k, v]) => {
        if (deliveryForm.elements.namedItem(k)) deliveryForm.elements.namedItem(k).value = v || '';
      });
    } else {
      deliveryForm.elements.namedItem('batchLabel').value = `${state.deliveries.length + 1}ra Entrega`;
      if (institutionFilter.value !== 'all') deliveryForm.elements.namedItem('institution').value = institutionFilter.value;
    }
    deliveryDialog.showModal();
  }

  deliveryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(deliveryForm);
    const data = Object.fromEntries(fd.entries());
    if (editingId) {
      const target = state.deliveries.find((d) => d.id === editingId);
      if (target) Object.assign(target, data);
    } else {
      state.deliveries.unshift({ id: `del-${Date.now()}`, ...data });
    }
    saveState();
    deliveryDialog.close();
    render();
    showFeedback('Entrega de muestras guardada.');
  });

  // Modal 2: Atenciones
  const attentionDialog = document.getElementById('attention-dialog');
  const attentionForm = document.getElementById('attention-form');

  function openAttentionDialog(row = null) {
    populateSelects();
    attentionForm.reset();
    editingId = row?.id || null;
    document.getElementById('attention-dialog-title').textContent = row ? 'Editar atención con muestras' : 'Registrar atención con muestras';
    if (row) {
      Object.entries(row).forEach(([k, v]) => {
        if (attentionForm.elements.namedItem(k)) attentionForm.elements.namedItem(k).value = v ?? '';
      });
    } else {
      attentionForm.elements.namedItem('itemNumber').value = state.attentions.length + 1;
      if (institutionFilter.value !== 'all') attentionForm.elements.namedItem('institution').value = institutionFilter.value;
    }
    attentionDialog.showModal();
  }

  attentionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(attentionForm);
    const data = Object.fromEntries(fd.entries());
    if (editingId) {
      const target = state.attentions.find((a) => a.id === editingId);
      if (target) Object.assign(target, data);
    } else {
      state.attentions.unshift({ id: `att-${Date.now()}`, ...data });
    }
    saveState();
    attentionDialog.close();
    render();
    showFeedback('Atención con muestras guardada.');
  });

  // Modal 3: Recojos de muestras
  const samplePickupDialog = document.getElementById('sample-pickup-dialog');
  const samplePickupForm = document.getElementById('sample-pickup-form');

  function renderDraftPickupPatients() {
    const chips = document.getElementById('pickup-patients-chips');
    chips.replaceChildren();
    draftPickupPatients.forEach((name, idx) => {
      const chip = document.createElement('span');
      chip.className = 'patient-chip';
      chip.textContent = name;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = '×';
      btn.addEventListener('click', () => {
        draftPickupPatients.splice(idx, 1);
        renderDraftPickupPatients();
      });
      chip.append(btn);
      chips.append(chip);
    });
  }

  function renderDraftPickupProcesses() {
    const container = document.getElementById('pickup-processes-container');
    container.replaceChildren();
    draftPickupProcesses.forEach((proc, idx) => {
      const box = document.createElement('div');
      box.className = 'process-editor-box';
      box.innerHTML = `
        <div class="process-editor-grid">
          <label>N.º de Proceso (OC)<input type="text" class="proc-num" value="${proc.processNumber || ''}" placeholder="4505328380" /></label>
          <label>Código SAP<input type="text" class="proc-sap" value="${proc.sapCode || ''}" placeholder="020400165" /></label>
          <button type="button" class="secondary-button remove-proc-btn" style="color:#b91c1c;">Quitar</button>
        </div>
        <label>Material recogido (ítems y cantidades)<textarea rows="3" class="proc-items" placeholder="CLAVO INTRAMEDULAR DE TIBIA EXPERT 11X375 (04 UND)">${proc.itemsText || ''}</textarea></label>
      `;
      box.querySelector('.proc-num').addEventListener('input', (e) => { proc.processNumber = e.target.value; });
      box.querySelector('.proc-sap').addEventListener('input', (e) => { proc.sapCode = e.target.value; });
      box.querySelector('.proc-items').addEventListener('input', (e) => { proc.itemsText = e.target.value; });
      box.querySelector('.remove-proc-btn').addEventListener('click', () => {
        draftPickupProcesses.splice(idx, 1);
        renderDraftPickupProcesses();
      });
      container.append(box);
    });
  }

  function renderDraftSamplePhotos() {
    const preview = document.getElementById('sample-photos-preview');
    preview.replaceChildren();
    draftPickupPhotos.forEach((ph, idx) => {
      const wrap = document.createElement('div');
      wrap.className = 'sample-photo-thumb';
      const img = document.createElement('img');
      img.src = ph.url;
      img.alt = ph.name || 'Foto';
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'sample-photo-remove';
      del.textContent = '×';
      del.addEventListener('click', () => {
        draftPickupPhotos.splice(idx, 1);
        renderDraftSamplePhotos();
      });
      wrap.append(img, del);
      preview.append(wrap);
    });
  }

  function openSamplePickupDialog(pickup = null) {
    populateSelects();
    samplePickupForm.reset();
    editingId = pickup?.id || null;
    document.getElementById('sample-pickup-dialog-title').textContent = pickup ? 'Editar recojo de muestras' : 'Registrar recojo de muestras';

    const datalist = document.getElementById('attention-patients-datalist');
    datalist.replaceChildren();
    [...new Set(state.attentions.map((a) => a.patient).filter(Boolean))].forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p;
      datalist.append(opt);
    });

    if (pickup) {
      samplePickupForm.elements.namedItem('pickupLabel').value = pickup.pickupLabel || '';
      samplePickupForm.elements.namedItem('institution').value = pickup.institution || '';
      samplePickupForm.elements.namedItem('pickupDate').value = pickup.pickupDate || '';
      samplePickupForm.elements.namedItem('pickupTime').value = pickup.pickupTime || '';
      samplePickupForm.elements.namedItem('driver').value = pickup.driver || '';
      draftPickupPatients = [...(pickup.patients || [])];
      draftPickupProcesses = (pickup.processes || []).map((pr) => ({ ...pr }));
      draftPickupPhotos = (pickup.photos || []).map((ph) => ({ ...ph }));
    } else {
      samplePickupForm.elements.namedItem('pickupLabel').value = `${state.pickups.length + 1}° Recojo de Muestras`;
      if (institutionFilter.value !== 'all') samplePickupForm.elements.namedItem('institution').value = institutionFilter.value;
      draftPickupPatients = [];
      draftPickupProcesses = [{ processNumber: '', sapCode: '', itemsText: '' }];
      draftPickupPhotos = [];
    }

    renderDraftPickupPatients();
    renderDraftPickupProcesses();
    renderDraftSamplePhotos();
    samplePickupDialog.showModal();
  }

  document.getElementById('add-pickup-patient-btn').addEventListener('click', () => {
    const inp = document.getElementById('pickup-patient-input');
    const val = inp.value.trim().toUpperCase();
    if (!val) return;
    if (!draftPickupPatients.includes(val)) draftPickupPatients.push(val);
    inp.value = '';
    renderDraftPickupPatients();
  });

  document.getElementById('add-process-block-btn').addEventListener('click', () => {
    draftPickupProcesses.push({ processNumber: '', sapCode: '', itemsText: '' });
    renderDraftPickupProcesses();
  });

  const samplePhotosInput = document.getElementById('sample-photos-input');
  document.getElementById('add-sample-photos-btn').addEventListener('click', () => samplePhotosInput.click());
  samplePhotosInput.addEventListener('change', async () => {
    const files = Array.from(samplePhotosInput.files || []);
    for (const file of files) {
      const url = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(file);
      });
      draftPickupPhotos.push({ name: file.name, url });
    }
    samplePhotosInput.value = '';
    renderDraftSamplePhotos();
  });

  samplePickupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(samplePickupForm);
    const record = {
      pickupLabel: String(fd.get('pickupLabel') || '').trim(),
      institution: String(fd.get('institution') || '').trim(),
      pickupDate: String(fd.get('pickupDate') || ''),
      pickupTime: String(fd.get('pickupTime') || ''),
      driver: String(fd.get('driver') || '').trim(),
      patients: [...draftPickupPatients],
      processes: draftPickupProcesses.filter((p) => p.processNumber || p.sapCode || p.itemsText),
      photos: [...draftPickupPhotos]
    };
    if (editingId) {
      const target = state.pickups.find((p) => p.id === editingId);
      if (target) Object.assign(target, record);
    } else {
      state.pickups.unshift({ id: `sp-${Date.now()}`, ...record });
    }
    saveState();
    samplePickupDialog.close();
    render();
    showFeedback('Recojo de muestras guardado con su evidencia.');
  });

  // Catálogos modales
  document.getElementById('open-institutions-catalog')?.addEventListener('click', () => {
    const ul = document.getElementById('institutions-list');
    ul.replaceChildren();
    institutions.forEach((i) => {
      const li = document.createElement('li');
      li.textContent = `${i.name} (${i.type})`;
      ul.append(li);
    });
    document.getElementById('institutions-dialog').showModal();
  });

  document.getElementById('institution-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get('institutionName') || '').trim();
    const type = String(fd.get('institutionType') || 'Hospital');
    if (name && !institutions.some((i) => i.name.toLowerCase() === name.toLowerCase())) {
      institutions.push({ name, type });
      saveCatalogs();
      populateSelects();
      e.currentTarget.reset();
      document.getElementById('institutions-dialog').close();
    }
  });

  document.getElementById('open-people-catalog')?.addEventListener('click', () => {
    const ulInst = document.getElementById('instrumentists-list');
    const ulDrv = document.getElementById('drivers-list');
    ulInst.replaceChildren();
    ulDrv.replaceChildren();
    instrumentists.forEach((p) => { const li = document.createElement('li'); li.textContent = p; ulInst.append(li); });
    drivers.forEach((p) => { const li = document.createElement('li'); li.textContent = p; ulDrv.append(li); });
    document.getElementById('people-dialog').showModal();
  });

  institutionFilter.addEventListener('change', render);
  searchInput.addEventListener('input', render);

  render();
});
