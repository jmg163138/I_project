// 1. 제1전시장 안쪽 대형 부스 5곳 데이터 (초기 미배정)
const initialIndoorSlots = [
  {
    id: 'IN-01',
    shortTitle: '좌측 대형부스',
    name: '제1전시장 좌측 세로 대형부스',
    locationDesc: '제1전시장 서측 출입구 및 남자 화장실 라인 인접',
    flowDesc: '서측 통로를 통해 옥외 전시장 좌측 구역과 인접 이동',
    size: '30m × 20m (600㎡)',
    constraint: '부스 구조물 최대 높이 6m · 무주(기둥 없음)',
    status: 'available',
    company: null
  },
  {
    id: 'IN-02',
    shortTitle: '상단 좌측 대형부스',
    name: '제1전시장 상단 좌측 대형부스',
    locationDesc: '제1전시장 북측 메인 라인 좌측 구역',
    flowDesc: '입장 직후 정면 시야 확보 · 서측/중앙 통로 접근 용이',
    size: '32m × 16m (512㎡)',
    constraint: '부스 구조물 최대 높이 6m · 무주(기둥 없음)',
    status: 'available',
    company: null
  },
  {
    id: 'IN-03',
    shortTitle: '상단 중앙 대형부스',
    name: '제1전시장 상단 중앙 대형부스',
    locationDesc: '제1전시장 북측 정중앙 핵심 구역',
    flowDesc: '전시장 중앙 축을 따라 DOWN IN·옥외 중앙 광장과 직선 연결',
    size: '36m × 18m (648㎡)',
    constraint: '부스 구조물 최대 높이 6m · 양면 개방형 구조',
    status: 'available',
    company: null
  },
  {
    id: 'IN-04',
    shortTitle: '상단 우측 대형부스',
    name: '제1전시장 상단 우측 대형부스',
    locationDesc: '제1전시장 북측 메인 라인 우측 구역',
    flowDesc: '동측 통로 및 GS편의점·도피오 커피 방면 출구 인접',
    size: '32m × 16m (512㎡)',
    constraint: '부스 구조물 최대 높이 6m · 무주(기둥 없음)',
    status: 'available',
    company: null
  },
  {
    id: 'IN-05',
    shortTitle: '우측 대형부스',
    name: '제1전시장 우측 세로 대형부스',
    locationDesc: '제1전시장 동측 APEC-ro 방면 외곽 구역',
    flowDesc: '동측 출입구 및 옥외 전시장 우측 구역과 인접 이동',
    size: '30m × 20m (600㎡)',
    constraint: '부스 구조물 최대 높이 6m · 무주(기둥 없음)',
    status: 'available',
    company: null
  }
];

// 2. 초록색 옥외 전시장 5곳 데이터 (초기 미배정)
const initialOutdoorSlots = [
  {
    id: 'OUT-01',
    pinLabel: 'OUT-01 · 좌측상단',
    x: 18,
    y: 26,
    name: '옥외 전시장 좌측 상단 구역',
    locationDesc: '제1전시장 좌측 통로 및 남자 화장실·UP IN 연결선 인접',
    flowDesc: '제1전시장 서측 출구에서 야외광장으로 진입하는 초입 구역',
    size: '20m × 15m (300㎡)',
    constraint: '야외 파빌리온 설치 가능 · 무대 음향 기준 준수',
    status: 'available',
    company: null
  },
  {
    id: 'OUT-02',
    pinLabel: 'OUT-02 · 중앙상단',
    x: 50,
    y: 22,
    name: '옥외 전시장 중앙 상단 구역',
    locationDesc: '제1전시장 DOWN IN 정면 · 중앙 연결 광장 라인',
    flowDesc: '제1전시장 중앙 로비에서 내려오는 관람객 정면 노출 구역',
    size: '22m × 15m (330㎡)',
    constraint: '야외 파빌리온 설치 가능 · 중앙 보행로 이격 필수',
    status: 'available',
    company: null
  },
  {
    id: 'OUT-03',
    pinLabel: 'OUT-03 · 우측상단',
    x: 82,
    y: 26,
    name: '옥외 전시장 우측 상단 구역',
    locationDesc: 'GS편의점·도피오 커피·동측 연결 통로 방향 인접',
    flowDesc: '제1전시장 동측 출구 및 편의시설 이용객 동선 인접',
    size: '20m × 15m (300㎡)',
    constraint: '야외 파빌리온 설치 가능 · 무대 음향 기준 준수',
    status: 'available',
    company: null
  },
  {
    id: 'OUT-04',
    pinLabel: 'OUT-04 · 좌측하단',
    x: 25,
    y: 76,
    name: '옥외 전시장 좌측 하단 구역',
    locationDesc: '옥외 전시장 남서측 외곽 구역',
    flowDesc: '외곽 대기 라인 확보가 유리하며 보행 간섭이 적은 구역',
    size: '20m × 14m (280㎡)',
    constraint: '야외 파빌리온 설치 가능 · 반입 차량 진입 용이',
    status: 'available',
    company: null
  },
  {
    id: 'OUT-05',
    pinLabel: 'OUT-05 · 우측하단',
    x: 75,
    y: 76,
    name: '옥외 전시장 우측 하단 구역',
    locationDesc: '옥외 전시장 남동측 · APEC-ro 방면 인접 구역',
    flowDesc: '야외 광장 남동측 개방 구역 · 단독 대기열 구성 가능',
    size: '20m × 14m (280㎡)',
    constraint: '야외 파빌리온 설치 가능 · 반입 차량 진입 용이',
    status: 'available',
    company: null
  }
];

let indoorSlots = JSON.parse(JSON.stringify(initialIndoorSlots));
let outdoorSlots = JSON.parse(JSON.stringify(initialOutdoorSlots));

let activeInspectTarget = null;
let selectedIndoorId = null;
let selectedOutdoorId = null;
let selectedCompany = '';

const slotsCanvasEl = document.getElementById('outdoor-slots-canvas');
const indoorRemainingEl = document.getElementById('indoor-remaining-count');
const outdoorRemainingEl = document.getElementById('outdoor-remaining-count');
const stripRemainingEl = document.getElementById('strip-remaining');
const previewBarTextEl = document.getElementById('preview-bar-text');
const emptyDetailEl = document.getElementById('slot-detail-empty');
const detailCardEl = document.getElementById('slot-detail-card');
const summaryCompanyEl = document.getElementById('summary-company');
const summaryIndoorEl = document.getElementById('summary-indoor-slot');
const summaryOutdoorEl = document.getElementById('summary-outdoor-slot');
const submitBtnEl = document.getElementById('btn-submit-booking');
const helperTextEl = document.getElementById('submit-helper-text');
const customInputEl = document.getElementById('custom-company-field');
const resultModalEl = document.getElementById('result-modal');

function findSlotByTarget(target) {
  if (!target) return null;
  if (target.zone === 'indoor') {
    return indoorSlots.find(s => s.id === target.id) || null;
  }
  return outdoorSlots.find(s => s.id === target.id) || null;
}

// 우측 상세 패널 업데이트 (면적 + 주변 동선 + 현장 특이사항)
function renderDetailPanel() {
  const slot = findSlotByTarget(activeInspectTarget);
  if (!slot) {
    emptyDetailEl.classList.remove('hidden');
    detailCardEl.classList.add('hidden');
    return;
  }

  emptyDetailEl.classList.add('hidden');
  detailCardEl.classList.remove('hidden');

  const isOccupied = slot.status === 'occupied';
  document.getElementById('detail-code').textContent = slot.id;
  document.getElementById('detail-name').textContent = slot.name;
  document.getElementById('detail-location-desc').textContent = slot.locationDesc;
  document.getElementById('detail-flow-desc').textContent = slot.flowDesc;
  document.getElementById('detail-size').textContent = slot.size;
  document.getElementById('detail-constraint').textContent = slot.constraint;

  const chip = document.getElementById('detail-status-chip');
  if (isOccupied) {
    chip.textContent = `${slot.company} 배정됨`;
    chip.classList.add('occupied');
  } else {
    chip.textContent = '배정 가능';
    chip.classList.remove('occupied');
  }
}

// STEP 3 요약 및 신청 버튼 상태 갱신 (옥내 + 옥외 둘 다 선택 필수)
function updateActionState() {
  const hasCompany = selectedCompany.length > 0;
  const inSlot = indoorSlots.find(s => s.id === selectedIndoorId && s.status === 'available');
  const outSlot = outdoorSlots.find(s => s.id === selectedOutdoorId && s.status === 'available');
  const hasBothSlots = Boolean(inSlot && outSlot);

  if (hasCompany) {
    summaryCompanyEl.textContent = selectedCompany;
    summaryCompanyEl.classList.remove('text-muted');
  } else {
    summaryCompanyEl.textContent = '미입력';
    summaryCompanyEl.classList.add('text-muted');
  }

  if (inSlot) {
    summaryIndoorEl.textContent = `${inSlot.id} · ${inSlot.shortTitle}`;
    summaryIndoorEl.classList.remove('text-muted');
  } else {
    summaryIndoorEl.textContent = '미선택 (필수)';
    summaryIndoorEl.classList.add('text-muted');
  }

  if (outSlot) {
    summaryOutdoorEl.textContent = `${outSlot.id} · ${outSlot.name.replace('옥외 전시장 ', '')}`;
    summaryOutdoorEl.classList.remove('text-muted');
  } else {
    summaryOutdoorEl.textContent = '미선택 (필수)';
    summaryOutdoorEl.classList.add('text-muted');
  }

  if (hasCompany && hasBothSlots) {
    submitBtnEl.disabled = false;
    helperTextEl.textContent = `${selectedCompany} 기업으로 ${inSlot.id} + ${outSlot.id} 자리를 배정 신청합니다.`;
  } else {
    submitBtnEl.disabled = true;

    const missing = [];
    if (!hasCompany) missing.push('기업명 입력');
    if (!inSlot) missing.push('옥내 대형부스 선택');
    if (!outSlot) missing.push('옥외 전시장 구역 선택');

    helperTextEl.textContent = `남은 필수 항목: ${missing.join(', ')}`;
  }
}

// 제1전시장 안쪽 대형부스 5곳 렌더링
function renderIndoorSlots() {
  const availableCount = indoorSlots.filter(s => s.status === 'available').length;
  indoorRemainingEl.textContent = availableCount;

  indoorSlots.forEach((slot) => {
    const btn = document.getElementById(`indoor-btn-${slot.id}`);
    if (!btn) return;

    const isSelected = slot.id === selectedIndoorId;
    const isOccupied = slot.status === 'occupied';

    btn.className = `map-booth indoor-slot-btn ${slot.id === 'IN-01' ? 'left-tall' : slot.id === 'IN-05' ? 'right-tall' : 'top-large'} ${isOccupied ? 'occupied' : ''} ${isSelected ? 'selected' : ''}`;

    const statusLabel = isOccupied
      ? slot.company
      : (isSelected ? '✓ 선택됨' : '클릭 선택');

    btn.innerHTML = `
      <span class="indoor-slot-code">${slot.id}</span>
      <span class="indoor-slot-title">${slot.shortTitle}</span>
      <span class="indoor-slot-sub">${statusLabel}</span>
    `;

    btn.onmouseenter = () => {
      const stateTxt = isOccupied ? `[${slot.company} 배정 완료]` : '[배정 가능 · 클릭 선택]';
      previewBarTextEl.textContent = `${slot.id} ${stateTxt} ${slot.name} — ${slot.locationDesc}`;
    };

    btn.onmouseleave = () => {
      const current = findSlotByTarget(activeInspectTarget);
      if (current) {
        previewBarTextEl.textContent = `확인 중인 위치: ${current.id} (${current.name}) — ${current.locationDesc}`;
      } else {
        previewBarTextEl.textContent = '제1전시장 대형 부스(IN-01~05)와 옥외 전시장 구역(OUT-01~05)을 모두 선택해주세요.';
      }
    };

    btn.onclick = () => {
      activeInspectTarget = { zone: 'indoor', id: slot.id };
      if (!isOccupied) {
        selectedIndoorId = selectedIndoorId === slot.id ? null : slot.id;
      }
      previewBarTextEl.textContent = `확인 중인 위치: ${slot.id} (${slot.name}) — ${slot.locationDesc}`;
      renderAll();
    };
  });
}

// 초록색 옥외 전시장 내 5개 위치 핀 렌더링
function renderOutdoorSlots() {
  slotsCanvasEl.innerHTML = '';
  const availableCount = outdoorSlots.filter(s => s.status === 'available').length;
  outdoorRemainingEl.textContent = availableCount;
  stripRemainingEl.textContent = availableCount;

  outdoorSlots.forEach((slot) => {
    const isSelected = slot.id === selectedOutdoorId;
    const isOccupied = slot.status === 'occupied';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `map-pin-btn ${isOccupied ? 'occupied' : ''} ${isSelected ? 'selected' : ''}`;
    btn.style.left = `${slot.x}%`;
    btn.style.top = `${slot.y}%`;

    btn.innerHTML = `
      <span>${slot.pinLabel}</span>
      ${isOccupied ? `<span class="pin-company-tag">${slot.company}</span>` : ''}
    `;

    btn.addEventListener('mouseenter', () => {
      const stateTxt = isOccupied ? `[${slot.company} 배정 완료]` : '[배정 가능 · 클릭 선택]';
      previewBarTextEl.textContent = `${slot.id} ${stateTxt} ${slot.name} — ${slot.locationDesc}`;
    });

    btn.addEventListener('mouseleave', () => {
      const current = findSlotByTarget(activeInspectTarget);
      if (current) {
        previewBarTextEl.textContent = `확인 중인 위치: ${current.id} (${current.name}) — ${current.locationDesc}`;
      } else {
        previewBarTextEl.textContent = '제1전시장 대형 부스(IN-01~05)와 옥외 전시장 구역(OUT-01~05)을 모두 선택해주세요.';
      }
    });

    btn.addEventListener('click', () => {
      activeInspectTarget = { zone: 'outdoor', id: slot.id };
      if (!isOccupied) {
        selectedOutdoorId = selectedOutdoorId === slot.id ? null : slot.id;
      }
      previewBarTextEl.textContent = `확인 중인 위치: ${slot.id} (${slot.name}) — ${slot.locationDesc}`;
      renderAll();
    });

    slotsCanvasEl.appendChild(btn);
  });
}

function renderAll() {
  renderIndoorSlots();
  renderOutdoorSlots();
  renderDetailPanel();
  updateActionState();
}

// 기업명 직접 입력
customInputEl.addEventListener('input', (e) => {
  selectedCompany = e.target.value.trim();
  updateActionState();
});

// 배정 신청 확정 (옥내 + 옥외 둘 다 선택되었을 때만 실행)
submitBtnEl.addEventListener('click', () => {
  if (!selectedCompany) return;
  const inSlot = indoorSlots.find(s => s.id === selectedIndoorId && s.status === 'available');
  const outSlot = outdoorSlots.find(s => s.id === selectedOutdoorId && s.status === 'available');
  if (!inSlot || !outSlot) return;

  inSlot.status = 'occupied';
  inSlot.company = selectedCompany;

  outSlot.status = 'occupied';
  outSlot.company = selectedCompany;

  const bookedCompanyName = selectedCompany;
  const bookedIndoorText = `${inSlot.id} · ${inSlot.shortTitle}`;
  const bookedOutdoorText = `${outSlot.id} · ${outSlot.name}`;

  selectedIndoorId = null;
  selectedOutdoorId = null;
  activeInspectTarget = null;
  selectedCompany = '';
  customInputEl.value = '';

  document.getElementById('modal-headline').textContent = `${bookedCompanyName} 옥내 · 옥외 배정 확정`;
  document.getElementById('modal-company-info').textContent = bookedCompanyName;
  document.getElementById('modal-indoor-info').textContent = bookedIndoorText;
  document.getElementById('modal-outdoor-info').textContent = bookedOutdoorText;

  renderAll();
  resultModalEl.classList.remove('hidden');
});

// 모달 제어
document.getElementById('btn-close-modal').addEventListener('click', () => {
  resultModalEl.classList.add('hidden');
});

document.getElementById('btn-another-slot').addEventListener('click', () => {
  resultModalEl.classList.add('hidden');
  customInputEl.focus();
});

// 전체 초기화
document.getElementById('btn-reset-demo').addEventListener('click', () => {
  indoorSlots = JSON.parse(JSON.stringify(initialIndoorSlots));
  outdoorSlots = JSON.parse(JSON.stringify(initialOutdoorSlots));
  activeInspectTarget = null;
  selectedIndoorId = null;
  selectedOutdoorId = null;
  selectedCompany = '';
  customInputEl.value = '';
  resultModalEl.classList.add('hidden');

  renderAll();
});

lucide.createIcons();
renderAll();