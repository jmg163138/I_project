// 실제 BEXCO 옥외 전시장 배치도(상단 3개 + 하단 2개) 초기 데이터 — 모두 미배정(비어 있음) 상태
const initialSlots = [
  {
    id: 'OUT-01',
    name: '옥외 좌측 상단 구역 (서측 출입구 앞)',
    locationDesc: '제1전시장 스타벅스 · 서측 출입구 맞은편 위치',
    flowDesc: '서측 대형 부스 및 서측 게이트 관람객 유입 최단 동선',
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
    name: '옥외 중앙 상단 구역 (메인 광장 중심)',
    locationDesc: '벡스코 현장지원센터 · 중앙 메인 출입구 정면',
    flowDesc: '제1전시장 중앙 로비에서 가장 먼저 보이는 핵심 시야 구역',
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
    name: '옥외 우측 상단 구역 (동측 편의시설 앞)',
    locationDesc: 'GS편의점 · 도피오 커피 · 동측 원형광장 연결부',
    flowDesc: '동측 대형 부스 인접 출구와 바로 연결되는 구역',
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
    name: '옥외 좌측 하단 구역 (야외광장 남서측)',
    locationDesc: '옥외 전시장 남서측 대형 파빌리온 존',
    flowDesc: '대기열이 길어도 통행 방해가 없는 독립 대기 공간 확보',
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
    name: '옥외 우측 하단 구역 (야외광장 남동측)',
    locationDesc: 'APEC-ro 방면 진입로 및 원형 광장 하단 인접',
    flowDesc: '야외 특설 이벤트 및 관람객 체류 분산에 유리한 구역',
    size: '20m × 14m (280㎡)',
    infra: '전력 40kW · 와이파이 6E 지원',
    recommend: '야외 이벤트 무대 + 시연 부스 32석',
    effect: '제1전시장 대기 약 21% 분산',
    reduction: 21,
    status: 'available',
    company: null
  }
];

let slots = JSON.parse(JSON.stringify(initialSlots));
let majorHallCompanies = [null, null, null, null, null]; // 제1전시장 대형 부스 5곳
let selectedSlotId = null;
let selectedCompany = '';

const remainingCountEl = document.getElementById('remaining-count');
const congestionTextEl = document.getElementById('indoor-congestion-text');
const previewBarTextEl = document.getElementById('preview-bar-text');
const emptyDetailEl = document.getElementById('slot-detail-empty');
const detailCardEl = document.getElementById('slot-detail-card');
const summaryCompanyEl = document.getElementById('summary-company');
const summarySlotEl = document.getElementById('summary-slot');
const submitBtnEl = document.getElementById('btn-submit-booking');
const helperTextEl = document.getElementById('submit-helper-text');
const customInputEl = document.getElementById('custom-company-field');
const resultModalEl = document.getElementById('result-modal');

// 제1전시장 대형 부스 5곳 상태 렌더링 (초기에는 모두 비어 있음)
function renderIndoorMajorSlots() {
  document.querySelectorAll('.major-slot').forEach((box) => {
    const idx = Number(box.dataset.majorIndex);
    const assignedCompany = majorHallCompanies[idx];
    const labelEl = box.querySelector('.booth-label');
    const subEl = box.querySelector('.major-sub');

    if (assignedCompany) {
      box.classList.add('assigned');
      labelEl.textContent = assignedCompany;
      subEl.textContent = '배정 완료';
    } else {
      box.classList.remove('assigned');
      labelEl.textContent = `대형 부스 ${idx + 1}`;
      subEl.textContent = '미배정';
    }
  });
}

// 실시간 혼잡도 수치 계산 (아무도 신청 안 한 초기 상태 92%)
function calculateCongestion() {
  const occupiedCount = slots.filter(s => s.status === 'occupied').length;
  const baseCongestion = 92 - occupiedCount * 11;
  const activeSlot = slots.find(s => s.id === selectedSlotId && s.status === 'available');
  const previewReduction = activeSlot ? Math.round(activeSlot.reduction * 0.4) : 0;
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

// 신청 버튼 활성화 및 안내 문구 갱신
function updateActionState() {
  const currentSlot = slots.find(s => s.id === selectedSlotId);
  const hasCompany = selectedCompany.length > 0;
  const isAvailableSlot = currentSlot && currentSlot.status === 'available';

  if (hasCompany) {
    summaryCompanyEl.textContent = selectedCompany;
    summaryCompanyEl.classList.remove('text-muted');
  } else {
    summaryCompanyEl.textContent = '미입력';
    summaryCompanyEl.classList.add('text-muted');
  }

  if (currentSlot) {
    summarySlotEl.textContent = isAvailableSlot
      ? `${currentSlot.id} · ${currentSlot.name.split('(')[0].trim()}`
      : `${currentSlot.id} (배정 완료 구역)`;
    summarySlotEl.classList.remove('text-muted');
  } else {
    summarySlotEl.textContent = '지도에서 미선택';
    summarySlotEl.classList.add('text-muted');
  }

  if (hasCompany && isAvailableSlot) {
    submitBtnEl.disabled = false;
    helperTextEl.textContent = `${selectedCompany}의 제1전시장 대형 부스 및 옥외 ${currentSlot.id} 구역을 배정합니다.`;
  } else if (!hasCompany && !isAvailableSlot) {
    submitBtnEl.disabled = true;
    helperTextEl.textContent = '기업명을 입력하고 지도에서 원하는 부스 위치를 클릭해주세요.';
  } else if (!hasCompany) {
    submitBtnEl.disabled = true;
    helperTextEl.textContent = 'STEP 1에서 참여 기업명을 먼저 입력해주세요.';
  } else {
    submitBtnEl.disabled = true;
    helperTextEl.textContent = '지도에서 배정 가능한 빈 옥외 구역을 클릭해주세요.';
  }
}

// 지도 위 5개 실제 부스 도형 렌더링
function renderMapSlots() {
  const availableCount = slots.filter(s => s.status === 'available').length;
  remainingCountEl.textContent = availableCount;

  slots.forEach((slot) => {
    const btn = document.getElementById(`map-btn-${slot.id}`);
    if (!btn) return;

    const isSelected = slot.id === selectedSlotId;
    const isOccupied = slot.status === 'occupied';

    btn.className = `map-slot-btn ${isOccupied ? 'occupied' : ''} ${isSelected ? 'selected' : ''}`;
    btn.innerHTML = `
      <span class="slot-btn-code">${slot.id}</span>
      <span class="slot-btn-sub">${isOccupied ? slot.company : (isSelected ? '✓ 위치 선택됨' : '미배정 · 선택 가능')}</span>
    `;

    // 마우스 오버 시 지도 하단 바에서 위치 즉시 미리보기
    btn.onmouseenter = () => {
      const statusLabel = isOccupied ? `[${slot.company} 배정 완료]` : '[배정 가능]';
      previewBarTextEl.textContent = `${slot.id} ${statusLabel} ${slot.name} — ${slot.locationDesc} (${slot.flowDesc})`;
    };

    btn.onmouseleave = () => {
      if (selectedSlotId) {
        const current = slots.find(s => s.id === selectedSlotId);
        if (current) {
          previewBarTextEl.textContent = `선택된 위치: ${current.id} (${current.name}) — ${current.locationDesc}`;
        }
      } else {
        previewBarTextEl.textContent = '옥외 전시장의 초록색 구역 위 직사각형 부스(5곳)에 마우스를 올리거나 클릭하면 주변 시설과 동선 정보가 표시됩니다.';
      }
    };

    // 클릭 시 우측 패널에 실제 위치와 상세 스펙 표시
    btn.onclick = () => handleSelectSlot(slot.id);
  });

  renderIndoorMajorSlots();
  calculateCongestion();
  updateActionState();
}

// 지도에서 특정 부스 위치 클릭 시 동작
function handleSelectSlot(slotId) {
  selectedSlotId = slotId;
  const slot = slots.find(s => s.id === slotId);
  if (!slot) return;

  const isOccupied = slot.status === 'occupied';

  emptyDetailEl.classList.add('hidden');
  detailCardEl.classList.remove('hidden');

  document.getElementById('detail-code').textContent = slot.id;
  document.getElementById('detail-name').textContent = slot.name;
  document.getElementById('detail-location-desc').textContent = slot.locationDesc;
  document.getElementById('detail-flow-desc').textContent = slot.flowDesc;
  document.getElementById('detail-size').textContent = slot.size;
  document.getElementById('detail-infra').textContent = slot.infra;
  document.getElementById('detail-recommend').textContent = slot.recommend;
  document.getElementById('detail-effect').textContent = slot.effect;

  const statusChip = document.getElementById('detail-status-chip');
  if (isOccupied) {
    statusChip.textContent = `${slot.company} 배정됨`;
    statusChip.classList.add('occupied');
  } else {
    statusChip.textContent = '배정 가능';
    statusChip.classList.remove('occupied');
  }

  previewBarTextEl.textContent = `선택된 위치: ${slot.id} (${slot.name}) — ${slot.locationDesc}`;
  renderMapSlots();
}

// 기업명 직접 입력 이벤트
customInputEl.addEventListener('input', (e) => {
  selectedCompany = e.target.value.trim();
  updateActionState();
});

// 배정 신청 완료 처리
submitBtnEl.addEventListener('click', () => {
  if (!selectedSlotId || !selectedCompany) return;
  const slotIndex = slots.findIndex(s => s.id === selectedSlotId);
  if (slotIndex === -1 || slots[slotIndex].status === 'occupied') return;

  const beforePercent = calculateCongestion();
  slots[slotIndex].status = 'occupied';
  slots[slotIndex].company = selectedCompany;

  // 제1전시장 대형 부스 5곳 중 해당 인덱스에 기업명 함께 반영
  majorHallCompanies[slotIndex] = selectedCompany;

  const bookedSlot = { ...slots[slotIndex] };
  selectedSlotId = null;
  selectedCompany = '';
  customInputEl.value = '';

  const afterPercent = calculateCongestion();

  document.getElementById('modal-headline').textContent = `${bookedSlot.company} · ${bookedSlot.id} 구역 배정 확정`;
  document.getElementById('modal-slot-info').textContent = `${bookedSlot.id} · ${bookedSlot.name}`;
  document.getElementById('modal-location-info').textContent = bookedSlot.locationDesc;
  document.getElementById('modal-congestion-diff').textContent = `${beforePercent}% → ${afterPercent}% (${Math.max(5, beforePercent - afterPercent)}%p 완화)`;

  emptyDetailEl.classList.remove('hidden');
  detailCardEl.classList.add('hidden');

  renderMapSlots();
  resultModalEl.classList.remove('hidden');
});

// 모달 닫기
document.getElementById('btn-close-modal').addEventListener('click', () => {
  resultModalEl.classList.add('hidden');
});

document.getElementById('btn-another-slot').addEventListener('click', () => {
  resultModalEl.classList.add('hidden');
  customInputEl.focus();
});

// 전체 초기화
document.getElementById('btn-reset-demo').addEventListener('click', () => {
  slots = JSON.parse(JSON.stringify(initialSlots));
  majorHallCompanies = [null, null, null, null, null];
  selectedSlotId = null;
  selectedCompany = '';
  customInputEl.value = '';

  emptyDetailEl.classList.remove('hidden');
  detailCardEl.classList.add('hidden');
  resultModalEl.classList.add('hidden');

  renderMapSlots();
});

// 초기 아이콘 및 지도 렌더링
lucide.createIcons();
renderMapSlots();