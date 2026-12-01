// 1. 제1전시장 안쪽 대형 부스 5곳 데이터 (초기 미배정)
const initialIndoorSlots = [
  {
    id: 'IN-01',
    shortTitle: '좌측 대형부스',
    name: '제1전시장 좌측 세로 대형부스',
    locationDesc: '제1전시장 서측 출입구 및 남자 화장실 라인 인접',
    flowDesc: '서측 통로를 통해 옥외 전시장 좌측 구역과 연계 가능',
    size: '30m × 20m (600㎡)',
    infra: '고용량 70kW · 전용 광케이블',
    recommend: '메인 시연존 + 옥외 좌측 체험존 분할 운영',
    effect: '옥외 체험존 연계 시 실내 대기 분산',
    status: 'available',
    company: null
  },
  {
    id: 'IN-02',
    shortTitle: '상단 좌측 대형부스',
    name: '제1전시장 상단 좌측 대형부스',
    locationDesc: '제1전시장 북측 메인 라인 좌측 구역',
    flowDesc: '입장 직후 시야에 들어오며 중앙/서측 통로와 연결',
    size: '32m × 16m (512㎡)',
    infra: '고용량 80kW · 전용 광케이블',
    recommend: '대형 시연 부스 + 옥외 구역 대기 분산',
    effect: '옥외 체험존 연계 시 실내 대기 분산',
    status: 'available',
    company: null
  },
  {
    id: 'IN-03',
    shortTitle: '상단 중앙 대형부스',
    name: '제1전시장 상단 중앙 대형부스',
    locationDesc: '제1전시장 북측 정중앙 핵심 구역',
    flowDesc: '전시장 중앙 축을 따라 옥외 중앙 광장과 직선 연결',
    size: '36m × 18m (648㎡)',
    infra: '고용량 100kW · 전용 광케이블',
    recommend: '대표작 시연 + 옥외 메인존 분산 운영',
    effect: '옥외 체험존 연계 시 실내 대기 분산',
    status: 'available',
    company: null
  },
  {
    id: 'IN-04',
    shortTitle: '상단 우측 대형부스',
    name: '제1전시장 상단 우측 대형부스',
    locationDesc: '제1전시장 북측 메인 라인 우측 구역',
    flowDesc: '동측 통로 및 GS편의점·도피오 커피 라인과 연계',
    size: '32m × 16m (512㎡)',
    infra: '고용량 80kW · 전용 광케이블',
    recommend: '시연 부스 + 옥외 우측 구역 분산 운영',
    effect: '옥외 체험존 연계 시 실내 대기 분산',
    status: 'available',
    company: null
  },
  {
    id: 'IN-05',
    shortTitle: '우측 대형부스',
    name: '제1전시장 우측 세로 대형부스',
    locationDesc: '제1전시장 동측 APEC-ro 방면 외곽 구역',
    flowDesc: '동측 출입구 및 옥외 전시장 우측 구역과 동선 연결',
    size: '30m × 20m (600㎡)',
    infra: '고용량 70kW · 전용 광케이블',
    recommend: '대형 체험존 + 옥외 동측 구역 분산',
    effect: '옥외 체험존 연계 시 실내 대기 분산',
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
    flowDesc: '제1전시장 서측 동선에서 옥외 전시장으로 진입하는 구역',
    size: '20m × 15m (300㎡)',
    infra: '고용량 50kW · 전용 광케이블',
    recommend: '대형 시연대 40석 + 대기열 키오스크',
    effect: '제1전시장 대기 약 28% 분산',
    reduction: 28,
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
    flowDesc: '제1전시장에서 야외광장으로 내려오는 핵심 정면 구역',
    size: '22m × 15m (330㎡)',
    infra: '고용량 55kW · 전용 광케이블',
    recommend: '메인 타이틀 대규모 체험존 48석',
    effect: '제1전시장 대기 약 30% 분산',
    reduction: 30,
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
    flowDesc: '제1전시장 우측 부스 및 편의시설 이용객 동선과 연결',
    size: '20m × 15m (300㎡)',
    infra: '전력 45kW · 야외 전광판 연동',
    recommend: '크로스 플랫폼 시연존 36석',
    effect: '제1전시장 대기 약 25% 분산',
    reduction: 25,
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
    flowDesc: '대기열을 길게 형성해도 통행 방해가 적은 독립 구역',
    size: '20m × 14m (280㎡)',
    infra: '전력 40kW · 전용 네트워크',
    recommend: '신작 단독 체험관 + 스탬프 부스',
    effect: '제1전시장 대기 약 22% 분산',
    reduction: 22,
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
    flowDesc: '야외 특설 이벤트 및 관람객 체류 분산에 유리한 위치',
    size: '20m × 14m (280㎡)',
    infra: '전력 40kW · 와이파이 6E 지원',
    recommend: '야외 이벤트 무대 + 시연 부스 32석',
    effect: '제1전시장 대기 약 21% 분산',
    reduction: 21,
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
const congestionTextEl = document.getElementById('indoor-congestion-text');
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

// 실시간 제1전시장 혼잡도 계산
function calculateCongestion() {
  const occupiedOutdoor = outdoorSlots.filter(s => s.status === 'occupied').length;
  const baseCongestion = 92 - occupiedOutdoor * 11;
  const previewOut = outdoorSlots.find(s => s.id === selectedOutdoorId && s.status === 'available');
  const previewReduction = previewOut ? Math.round(previewOut.reduction * 0.4) : 0;
  const finalPercent = Math.max(37, baseCongestion - previewReduction);

  congestionTextEl.textContent = `${finalPercent}%`;
  if (finalPercent >= 70) {
    congestionTextEl.className = 'text-danger';
  } else if (finalPercent >= 55) {
    congestionTextEl.className = 'text-warning';
  } else {
    congestionTextEl.className = 'text-success';
  }
  return finalPercent;
}

// 우측 상세 패널 업데이트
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
  document.getElementById('detail-infra').textContent = slot.infra;
  document.getElementById('detail-recommend').textContent = slot.recommend;
  document.getElementById('detail-effect').textContent = slot.effect;

  const chip = document.getElementById('detail-status-chip');
  if (isOccupied) {
    chip.textContent = `${slot.company} 배정됨`;
    chip.classList.add('occupied');
  } else {
    chip.textContent = '배정 가능';
    chip.classList.remove('occupied');
  }
}

// STEP 3 요약 및 신청 버튼 상태 갱신 (옥내 + 옥외 둘 다 선택 필수!)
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
  calculateCongestion();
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

  const beforePercent = calculateCongestion();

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

  const afterPercent = calculateCongestion();

  document.getElementById('modal-headline').textContent = `${bookedCompanyName} 옥내 · 옥외 배정 확정`;
  document.getElementById('modal-company-info').textContent = bookedCompanyName;
  document.getElementById('modal-indoor-info').textContent = bookedIndoorText;
  document.getElementById('modal-outdoor-info').textContent = bookedOutdoorText;
  document.getElementById('modal-congestion-diff').textContent = `${beforePercent}% → ${afterPercent}% (${Math.max(5, beforePercent - afterPercent)}%p 완화)`;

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