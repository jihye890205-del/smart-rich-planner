/**
 * Smart Rich Planner - Application Logic
 * Features: LocalStorage State, Monthly Interactive Calendar, Expense Analysis Chart, 
 *           Today's Stock Ticker with Live Sparklines, Responsive Interactive Modals.
 */

// 1. Initial State & Data Definition
let state = {
    events: [],
    currentYear: 2026,
    currentMonth: 5, // 0-indexed, so 5 is June
    selectedDate: '2026-06-30',
    budget: 1500000,
    theme: 'light',
    portfolio: [],
    totalAssets: 50000000,
    totalLoans: 20000000,
    diaries: [],
    activeTab: 'dashboard',
    topStocks: [],
    monthlyProfitData: []
};

// Default Popular Top 10 Stocks Data
const defaultTopStocks = [
    { rank: 1, name: '엔비디아', code: 'NVDA', price: 135.80, change: 4.82, volume: '48.2M', isUS: true },
    { rank: 2, name: '테슬라', code: 'TSLA', price: 187.50, change: -1.12, volume: '22.4M', isUS: true },
    { rank: 3, name: '애플', code: 'AAPL', price: 215.30, change: 3.25, volume: '35.1M', isUS: true },
    { rank: 4, name: '마이크로소프트', code: 'MSFT', price: 442.80, change: 1.15, volume: '18.9M', isUS: true },
    { rank: 5, name: '삼성전자', code: '005930', price: 77800, change: 0.91, volume: '14.2M', isUS: false },
    { rank: 6, name: '아마존', code: 'AMZN', price: 189.00, change: -0.45, volume: '20.6M', isUS: true },
    { rank: 7, name: 'SK하이닉스', code: '000660', price: 204500, change: 2.15, volume: '4.8M', isUS: false },
    { rank: 8, name: '알파벳 (구글)', code: 'GOOGL', price: 177.20, change: 0.85, volume: '15.4M', isUS: true },
    { rank: 9, name: '메타 (페이스북)', code: 'META', price: 498.50, change: -2.30, volume: '12.1M', isUS: true },
    { rank: 10, name: '현대차', code: '005380', price: 268500, change: 1.32, volume: '1.2M', isUS: false }
];

// Default 2026 Monthly Profit/Loss Data
const defaultMonthlyProfitData = [
    { month: '1월', profit: 120000 },
    { month: '2월', profit: 350000 },
    { month: '3월', profit: -220000 },
    { month: '4월', profit: 480000 },
    { month: '5월', profit: 750000 },
    { month: '6월', profit: 1100000 },
    { month: '7월', profit: 950000 },
    { month: '8월', profit: -180000 },
    { month: '9월', profit: 430000 },
    { month: '10월', profit: 890000 },
    { month: '11월', profit: 1050000 },
    { month: '12월', profit: 1580000 }
];

// Default Sample Diaries Data
const defaultDiaries = [
    { id: 'diary-1', date: '2026-06-28', mood: 'smile', title: '플래너 프로젝트 시작! 🌱', content: '오늘부터 스마트 리치 플래너 웹앱 제작에 본격적으로 착수했다. 모네 수채화 느낌의 파스텔 톤 색상들이 정말 마음에 든다. 앞으로 열심히 가계부와 일정을 관리해 봐야지.' },
    { id: 'diary-2', date: '2026-06-30', mood: 'happy', title: '보유 주식 수익률 상승! 🥰', content: '오늘 삼전이랑 하이닉스가 꽤 올랐다. AI 반도체 붐 덕분에 포트폴리오 평가액이 늘어나서 기분 좋은 하루다. 저녁에는 맛있는 음식을 먹으며 자축해야겠다.' }
];

// Default Sample Data (to make the dashboard look rich and complete out-of-the-box!)
const defaultEvents = [
    { id: '1', type: 'income', date: '2026-06-10', title: '회사 월급', amount: 3500000, category: '월급', recurring: false, time: '09:00', desc: '본업 고정 월 정기 급여' },
    { id: '2', type: 'expense', date: '2026-06-15', title: '이마트 장보기', amount: 152000, category: '식비', recurring: false, time: '18:30', desc: '가족 식자재 구매' },
    { id: '3', type: 'expense', date: '2026-06-25', title: '대중교통 교통카드', amount: 85000, category: '교통비', recurring: false, time: '23:59', desc: '지하철 및 버스 통합 비용' },
    { id: '4', type: 'expense', date: '2026-06-20', title: '넷플릭스 구독료', amount: 17000, category: '주거/통신', recurring: true, time: '10:00', desc: '월 정기 구독 지출' },
    { id: '5', type: 'investment', date: '2026-06-12', title: '미국 S&P 500 ETF 매수', amount: 500000, category: '주식', recurring: false, time: '15:30', desc: '연금저축계좌 자동 적립식 매수' },
    { id: '6', type: 'schedule', date: '2026-06-15', title: '거래처 미팅', amount: 0, category: '일정', recurring: false, time: '14:00', desc: '하반기 납품 계약 건 및 예산 협의', exerciseTime: 0 },
    { id: '8', type: 'income', date: '2026-06-22', title: '블로그 애드포스트 수익', amount: 120000, category: '부수입', recurring: false, time: '11:00', desc: '콘텐츠 제작 네이버 애드포스트 입금' },
    { id: '9', type: 'expense', date: '2026-06-30', title: '스타벅스 아메리카노', amount: 4500, category: '식비', recurring: false, time: '12:30', desc: '점심 식사 후 아메리카노 구매' },
    { id: '10', type: 'investment', date: '2026-06-30', title: '네이버 주식 소액 적립', amount: 50000, category: '주식', recurring: false, time: '15:10', desc: '남은 잔돈 저축성 매수' }
];

// Mock Stock Market Issues Data with historical points for sparklines
let stockIssues = [
    { code: 'NVDA', name: '엔비디아', reason: 'AI 칩 수요 폭발로 시가총액 1위 탈환 눈앞', price: 135.80, change: 4.82, history: [128.5, 129.2, 131.0, 130.4, 133.2, 134.1, 135.80] },
    { code: 'AAPL', name: '애플', reason: '온디바이스 AI 인텔리전스 발표로 시장 호조', price: 215.30, change: 3.25, history: [208.1, 209.5, 212.0, 211.2, 213.5, 214.0, 215.30] },
    { code: 'TSLA', name: '테슬라', reason: '인도 시장 전기차 공장 설립 협상 가속화', price: 187.50, change: -1.12, history: [192.4, 191.0, 189.5, 190.2, 188.0, 186.2, 187.50] }
];

// Category Lists per Event Type
const categories = {
    income: ['월급', '부수입', '투자수익', '기타'],
    expense: ['식비', '교통비', '쇼핑', '문화/레저', '주거/통신', '기타지출'],
    investment: ['주식', '적금/예금', '부동산', '연금', '기타투자']
};

let financeChart = null;

// 2. Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    // Check Login Session
    const sessionData = sessionStorage.getItem('srp_session');
    if (!sessionData) {
        window.location.href = 'login.html';
        return;
    }
    
    // Display logged in user
    const session = JSON.parse(sessionData);
    const sessionBadge = document.getElementById('user-session-display');
    const nameText = document.getElementById('user-name-text');
    if (sessionBadge && nameText) {
        sessionBadge.style.display = 'flex';
        nameText.textContent = `${session.name}님`;
    }

    loadState();
    setupEventListeners();
    initCurrentTime();
    renderAll();
    initStockWidget();
    // Refresh Icons (Lucide)
    lucide.createIcons();
});

// Load state from LocalStorage
function loadState() {
    const savedEvents = localStorage.getItem('srp_events');
    const savedBudget = localStorage.getItem('srp_budget');
    const savedTheme = localStorage.getItem('srp_theme');
    const savedPortfolio = localStorage.getItem('srp_portfolio');
    const savedDiaries = localStorage.getItem('srp_diaries');

    if (savedEvents) {
        state.events = JSON.parse(savedEvents);
        
        // Filter out all old schedule items and keep/inject ONLY the single "거래처 미팅" schedule as requested
        state.events = state.events.filter(e => e.type !== 'schedule');
        state.events.push({
            id: '6',
            type: 'schedule',
            date: '2026-06-15',
            title: '거래처 미팅',
            amount: 0,
            category: '일정',
            recurring: false,
            time: '14:00',
            desc: '하반기 납품 계약 건 및 예산 협의',
            exerciseTime: 0
        });
        localStorage.setItem('srp_events', JSON.stringify(state.events));
    } else {
        state.events = [...defaultEvents];
        localStorage.setItem('srp_events', JSON.stringify(state.events));
    }

    if (savedBudget) {
        state.budget = parseInt(savedBudget, 10);
    }
    document.getElementById('monthly-budget-input').value = state.budget;

    if (savedTheme) {
        state.theme = savedTheme;
    }
    document.documentElement.setAttribute('data-theme', state.theme);

    if (savedPortfolio) {
        state.portfolio = JSON.parse(savedPortfolio);
    } else {
        state.portfolio = [
            { code: '005930', name: '삼성전자', avgPrice: 72500, quantity: 50, currentPrice: 77800 },
            { code: '000660', name: 'SK하이닉스', avgPrice: 185000, quantity: 20, currentPrice: 204500 }
        ];
        localStorage.setItem('srp_portfolio', JSON.stringify(state.portfolio));
    }

    if (savedDiaries) {
        state.diaries = JSON.parse(savedDiaries);
    } else {
        state.diaries = [...defaultDiaries];
        localStorage.setItem('srp_diaries', JSON.stringify(state.diaries));
    }

    const savedTopStocks = localStorage.getItem('srp_top_stocks');
    if (savedTopStocks) {
        state.topStocks = JSON.parse(savedTopStocks);
    } else {
        state.topStocks = [...defaultTopStocks];
        localStorage.setItem('srp_top_stocks', JSON.stringify(state.topStocks));
    }

    const savedMonthlyProfit = localStorage.getItem('srp_monthly_profit');
    if (savedMonthlyProfit) {
        state.monthlyProfitData = JSON.parse(savedMonthlyProfit);
    } else {
        state.monthlyProfitData = [...defaultMonthlyProfitData];
        localStorage.setItem('srp_monthly_profit', JSON.stringify(state.monthlyProfitData));
    }

    const savedAssets = localStorage.getItem('srp_assets');
    if (savedAssets) {
        state.totalAssets = parseInt(savedAssets, 10);
    }
    document.getElementById('total-assets-input').value = state.totalAssets;

    const savedLoans = localStorage.getItem('srp_loans');
    if (savedLoans) {
        state.totalLoans = parseInt(savedLoans, 10);
    }
    document.getElementById('total-loans-input').value = state.totalLoans;
}

// Save state to LocalStorage
function saveState() {
    localStorage.setItem('srp_events', JSON.stringify(state.events));
    localStorage.setItem('srp_budget', state.budget.toString());
    localStorage.setItem('srp_theme', state.theme);
    localStorage.setItem('srp_portfolio', JSON.stringify(state.portfolio));
    localStorage.setItem('srp_assets', state.totalAssets.toString());
    localStorage.setItem('srp_loans', state.totalLoans.toString());
    localStorage.setItem('srp_diaries', JSON.stringify(state.diaries));
    localStorage.setItem('srp_top_stocks', JSON.stringify(state.topStocks));
    localStorage.setItem('srp_monthly_profit', JSON.stringify(state.monthlyProfitData));
}

// Initialize Time Display
function initCurrentTime() {
    const today = new Date();
    const formatted = `${today.getFullYear()}. ${String(today.getMonth() + 1).padStart(2, '0')}. ${String(today.getDate()).padStart(2, '0')}`;
    document.getElementById('time-text').textContent = formatted;
}

// 3. Render Dashboard Components
function renderAll() {
    renderCalendar();
    renderTimeline();
    updateStatsAndCharts();
    renderPortfolio();
    renderGeneralNews();
    renderWeather();
    renderMajorSchedules();
    renderTotalExerciseTime();
    renderTodayQuote();
}

// Generate & Render Calendar Days Grid
function renderCalendar() {
    const calendarDaysGrid = document.getElementById('calendar-days-grid');
    const monthYearTitle = document.getElementById('calendar-current-month-year');
    
    calendarDaysGrid.innerHTML = '';
    monthYearTitle.textContent = `${state.currentYear}년 ${state.currentMonth + 1}월`;

    // Calculate dates
    const firstDayIndex = new Date(state.currentYear, state.currentMonth, 1).getDay(); // Weekday of 1st day
    const totalDays = new Date(state.currentYear, state.currentMonth + 1, 0).getDate(); // Days in month
    const prevTotalDays = new Date(state.currentYear, state.currentMonth, 0).getDate(); // Days in prev month
    
    // 1) Padding days from previous month
    for (let i = firstDayIndex; i > 0; i--) {
        const dayDiv = document.createElement('div');
        dayDiv.className = 'calendar-day empty';
        calendarDaysGrid.appendChild(dayDiv);
    }

    // 2) Days of active month
    for (let day = 1; day <= totalDays; day++) {
        const dayDiv = document.createElement('div');
        dayDiv.className = 'calendar-day';
        
        const dateStr = `${state.currentYear}-${String(state.currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        dayDiv.dataset.date = dateStr;

        // Check if today
        const todayObj = new Date();
        const localTodayStr = new Date().toISOString().split('T')[0];
        if (dateStr === localTodayStr) {
            dayDiv.classList.add('today');
        }

        // Check if selected
        if (dateStr === state.selectedDate) {
            dayDiv.classList.add('selected');
        }

        // Day label
        const dayNumSpan = document.createElement('span');
        dayNumSpan.className = 'calendar-day-num';
        dayNumSpan.textContent = day;
        dayDiv.appendChild(dayNumSpan);

        // Grid day column color tags based on Sunday/Saturday
        const dayOfWeek = new Date(state.currentYear, state.currentMonth, day).getDay();
        if (dayOfWeek === 0) dayDiv.classList.add('sun');
        if (dayOfWeek === 6) dayDiv.classList.add('sat');

        // Events list container for this day
        const eventsContainer = document.createElement('div');
        eventsContainer.className = 'cell-events-container';

        // Filter and display events for this day
        const dayEvents = state.events.filter(e => e.date === dateStr);
        dayEvents.sort((a, b) => (a.time || '23:59').localeCompare(b.time || '23:59'));

        dayEvents.slice(0, 3).forEach(evt => {
            const badge = document.createElement('div');
            badge.className = `cell-event-badge ${evt.type}`;
            
            if (evt.type === 'schedule') {
                badge.textContent = evt.title;
            } else if (evt.type === 'income') {
                badge.textContent = `+${formatAmountShort(evt.amount)}`;
            } else if (evt.type === 'expense') {
                badge.textContent = `-${formatAmountShort(evt.amount)}`;
            } else if (evt.type === 'investment') {
                badge.textContent = `₩${formatAmountShort(evt.amount)}`;
            }
            eventsContainer.appendChild(badge);
        });

        // If there are more than 3 events
        if (dayEvents.length > 3) {
            const moreBadge = document.createElement('div');
            moreBadge.className = 'cell-event-badge schedule';
            moreBadge.style.opacity = '0.8';
            moreBadge.style.textAlign = 'center';
            moreBadge.textContent = `+${dayEvents.length - 3}개 더보기`;
            eventsContainer.appendChild(moreBadge);
        }

        dayDiv.appendChild(eventsContainer);

        // Click interaction
        dayDiv.addEventListener('click', () => {
            document.querySelectorAll('.calendar-day').forEach(el => el.classList.remove('selected'));
            dayDiv.classList.add('selected');
            state.selectedDate = dateStr;
            renderTimeline();
        });

        calendarDaysGrid.appendChild(dayDiv);
    }
}

// Render Timeline panel on the right sidebar
function renderTimeline() {
    const timelineTitle = document.getElementById('selected-date-title');
    const timelineEmpty = document.getElementById('timeline-empty');
    const timelineList = document.getElementById('timeline-list-container');

    const [year, month, day] = state.selectedDate.split('-').map(Number);
    
    // Check if the selected date is today
    const todayStr = new Date().toISOString().split('T')[0];
    const isToday = state.selectedDate === todayStr;
    const dayName = getDayName(new Date(year, month - 1, day).getDay());
    timelineTitle.innerHTML = `${month}월 ${day}일 (${dayName})${isToday ? ' <span class="today-marker" style="font-size: 0.75rem; background: var(--color-accent-glow); color: var(--color-accent); padding: 2px 6px; border-radius: 4px; margin-left: 6px;">오늘</span>' : ''}`;

    // Filter events
    const dayEvents = state.events.filter(e => e.date === state.selectedDate);
    dayEvents.sort((a, b) => (a.time || '23:59').localeCompare(b.time || '23:59'));

    if (dayEvents.length === 0) {
        timelineEmpty.style.display = 'flex';
        timelineList.style.display = 'none';
    } else {
        timelineEmpty.style.display = 'none';
        timelineList.style.display = 'flex';
        timelineList.innerHTML = '';

        dayEvents.forEach(evt => {
            const item = document.createElement('div');
            item.className = `timeline-item ${evt.type}`;

            // Format category pill
            let categoryHTML = '';
            if (evt.category) {
                categoryHTML = `<span class="timeline-item-cat">${evt.category}</span>`;
            }

            // Time rendering
            const timeStr = evt.time ? `<i data-lucide="clock" style="width:12px;height:12px;margin-right:3px;"></i>${evt.time}` : '시간 미지정';

            // Amount logic
            let amountHTML = '';
            if (evt.type !== 'schedule') {
                const prefix = evt.type === 'income' ? '+' : evt.type === 'expense' ? '-' : '₩';
                amountHTML = `<span class="timeline-item-amount">${prefix}${evt.amount.toLocaleString()}원</span>`;
            }

            item.innerHTML = `
                <div class="timeline-item-info">
                    <div class="timeline-item-title-row">
                        ${categoryHTML}
                        <span class="timeline-item-title" title="${evt.title}">${evt.title}</span>
                    </div>
                    <div class="timeline-item-meta">
                        <span>${timeStr}</span>
                        ${evt.recurring ? '<span style="color:var(--color-expense); font-weight:700;">[정기]</span>' : ''}
                        ${evt.desc ? `<span class="timeline-desc-tooltip" title="${evt.desc}" style="cursor:help; border-bottom:1px dotted var(--text-muted);">메모</span>` : ''}
                    </div>
                </div>
                ${amountHTML}
                <button class="delete-event-btn" data-id="${evt.id}" aria-label="삭제">
                    <i data-lucide="trash-2"></i>
                </button>
            `;

            // Delete action
            item.querySelector('.delete-event-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                deleteEvent(evt.id);
            });

            timelineList.appendChild(item);
        });

        lucide.createIcons();
    }
}

// Delete Event
function deleteEvent(id) {
    state.events = state.events.filter(e => e.id !== id);
    saveState();
    renderAll();
}

// Format short text representation of amount (e.g. 50,000 -> 5만 / 3,500,000 -> 350만)
function formatAmountShort(amount) {
    if (amount >= 10000) {
        const man = Math.floor(amount / 10000);
        return `${man}만`;
    }
    return amount.toLocaleString();
}

// Day of week name mapping
function getDayName(dayIndex) {
    const days = ['일', '월', '화', '수', '목', '금', '토'];
    return days[dayIndex];
}

// 4. Update Financial Status Indicators & Doughnut Chart
function updateStatsAndCharts() {
    // Current visible month metrics
    const currentMonthEvents = state.events.filter(evt => {
        const [y, m, d] = evt.date.split('-').map(Number);
        return y === state.currentYear && m === (state.currentMonth + 1);
    });

    let totalIncome = 0;
    let totalExpense = 0;
    let totalInvestment = 0;
    let totalRecurring = 0;

    // Categories breakdown for expenses
    const categoryTotals = {};
    categories.expense.forEach(cat => categoryTotals[cat] = 0);

    currentMonthEvents.forEach(evt => {
        if (evt.type === 'income') {
            totalIncome += evt.amount;
        } else if (evt.type === 'expense') {
            totalExpense += evt.amount;
            if (evt.recurring) {
                totalRecurring += evt.amount;
            }
            if (evt.category && categories.expense.includes(evt.category)) {
                categoryTotals[evt.category] = (categoryTotals[evt.category] || 0) + evt.amount;
            } else {
                categoryTotals['기타지출'] = (categoryTotals['기타지출'] || 0) + evt.amount;
            }
        } else if (evt.type === 'investment') {
            totalInvestment += evt.amount;
        }
    });

    const netSavings = totalIncome - totalExpense;

    // Update Text Fields
    document.getElementById('total-income-value').textContent = `${totalIncome.toLocaleString()}원`;
    document.getElementById('total-expense-value').textContent = `${totalExpense.toLocaleString()}원`;
    document.getElementById('net-savings-value').textContent = `${netSavings.toLocaleString()}원`;
    document.getElementById('total-recurring-text').textContent = `${totalRecurring.toLocaleString()}원`;
    document.getElementById('total-investment-text').textContent = `${totalInvestment.toLocaleString()}원`;

    // Apply color styling to savings if negative
    if (netSavings < 0) {
        document.getElementById('net-savings-value').style.color = 'var(--color-expense)';
    } else {
        document.getElementById('net-savings-value').style.color = 'var(--color-schedule)';
    }

    // Budget Tracker Update
    const budgetPct = state.budget > 0 ? Math.min(Math.round((totalExpense / state.budget) * 100), 100) : 0;
    document.getElementById('budget-percentage-text').textContent = `${budgetPct}%`;
    document.getElementById('budget-progress-fill').style.width = `${budgetPct}%`;
    document.getElementById('actual-expense-text').textContent = `${totalExpense.toLocaleString()}원`;
    document.getElementById('total-budget-text').textContent = `목표 예산: ${state.budget.toLocaleString()}원`;

    // Color gradient shift if budget exceeded
    if (budgetPct >= 90) {
        document.getElementById('budget-progress-fill').style.background = 'linear-gradient(90deg, #ef4444, #f97316)';
        document.getElementById('budget-percentage-text').style.color = 'var(--color-expense)';
    } else {
        document.getElementById('budget-progress-fill').style.background = 'linear-gradient(90deg, var(--color-accent), #ac8cc4)';
        document.getElementById('budget-percentage-text').style.color = 'var(--text-secondary)';
    }

    // Initialize or Update Chart.js Doughnut Chart
    renderDoughnutChart(categoryTotals);
}

// Chart.js renderer
function renderDoughnutChart(categoryTotals) {
    const ctx = document.getElementById('financeDoughnutChart').getContext('2d');
    
    // Check if chart has data
    const chartLabels = Object.keys(categoryTotals);
    const chartValues = Object.values(categoryTotals);
    const hasData = chartValues.some(val => val > 0);

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textThemeColor = isDark ? '#9fa6b2' : '#5c626d';
    const borderThemeColor = isDark ? '#1f2229' : '#f3f4f7';

    const dataSet = hasData ? chartValues : [1]; // dummy item for empty chart
    const labelSet = hasData ? chartLabels : ['지출 내역 없음'];
    const colorPalette = hasData ? [
        '#c48c8c', // 식비 (dusty rose)
        '#8ca2c4', // 교통비 (dusty blue)
        '#d0b89b', // 쇼핑 (muted sand/gold)
        '#8ba89a', // 문화/레저 (sage green)
        '#ac8cc4', // 주거/통신 (muted violet)
        '#9da4b0'  // 기타지출 (muted gray)
    ] : [isDark ? '#2e333f' : '#d2d6df']; // Muted gray placeholder

    if (financeChart) {
        financeChart.destroy();
    }

    financeChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labelSet,
            datasets: [{
                data: dataSet,
                backgroundColor: colorPalette,
                borderWidth: 2,
                borderColor: borderThemeColor,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '65%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: textThemeColor,
                        font: {
                            family: 'Noto Sans KR, sans-serif',
                            size: 10
                        },
                        boxWidth: 8,
                        padding: 10
                    }
                },
                tooltip: {
                    enabled: hasData,
                    callbacks: {
                        label: function(context) {
                            const val = context.raw;
                            return `${context.label}: ${val.toLocaleString()}원`;
                        }
                    }
                }
            }
        }
    });
}

// 5. Stock Market Widget & Sparkline Generation
function initStockWidget() {
    updateStockListDOM();
    
    // Periodically fluctuate prices slightly and redraw sparklines (interactive experience!)
    setInterval(() => {
        stockIssues.forEach(stock => {
            const fluctuation = (Math.random() - 0.49) * 0.5; // slight bias towards positive
            const oldPrice = stock.price;
            stock.price = Math.max(1, +(stock.price + fluctuation).toFixed(2));
            
            // Calculate new percentage change
            const basePrice = stock.history[0];
            stock.change = +(((stock.price - basePrice) / basePrice) * 100).toFixed(2);
            
            // Push to history, slide old one out
            stock.history.push(stock.price);
            stock.history.shift();
        });
        updateStockListDOM();

        // Flucluate portfolio stock prices
        state.portfolio.forEach(stock => {
            let pct = (Math.random() - 0.48) * 0.003; // -0.14% to +0.16%
            stock.currentPrice = Math.round(stock.currentPrice * (1 + pct));
        });
        renderPortfolio();

        // Flucluate Top 10 Stock prices
        state.topStocks.forEach(stock => {
            const pct = (Math.random() - 0.49) * 0.012; // slight fluctuations
            const oldPrice = stock.price;
            if (stock.isUS) {
                stock.price = Math.max(1, +(stock.price * (1 + pct)).toFixed(2));
            } else {
                stock.price = Math.max(100, Math.round(stock.price * (1 + pct)));
            }
            stock.change = +((stock.change + pct * 100).toFixed(2));
            stock.flashType = pct >= 0 ? 'up' : 'down';
        });
        saveState();

        if (state.activeTab === 'invest') {
            renderTopStocksTable(true);
        }
    }, 4000);
}

function updateStockListDOM() {
    const listContainer = document.getElementById('stock-issues-list');
    listContainer.innerHTML = '';

    stockIssues.forEach((stock, idx) => {
        const isUp = stock.change >= 0;
        const changeClass = isUp ? 'up' : 'down';
        const changeSign = isUp ? '+' : '';
        const trendIcon = isUp ? '▲' : '▼';

        const item = document.createElement('div');
        item.className = 'stock-item';
        item.innerHTML = `
            <div class="stock-info">
                <div class="stock-tag-row">
                    <span class="stock-code" style="color: ${isUp ? 'var(--color-expense)' : 'var(--color-schedule)'}">${stock.code}</span>
                    <span class="stock-name">${stock.name}</span>
                </div>
                <span class="stock-reason">${stock.reason}</span>
            </div>
            <div style="display: flex; align-items: center;">
                <canvas class="stock-sparkline" id="spark-${stock.code}"></canvas>
                <div class="stock-data">
                    <span class="stock-price">$${stock.price.toFixed(2)}</span>
                    <span class="stock-change ${changeClass}">${trendIcon} ${changeSign}${stock.change.toFixed(2)}%</span>
                </div>
            </div>
        `;
        listContainer.appendChild(item);
        
        // Draw sparkline canvas
        drawSparkline(`spark-${stock.code}`, stock.history, isUp);
    });
}

// Render Invested Stocks Portfolio Bar (Top)
function renderPortfolio() {
    const listContainer = document.getElementById('portfolio-stock-list');
    if (!listContainer) return;
    listContainer.innerHTML = '';

    let totalBuy = 0;
    let totalEval = 0;

    state.portfolio.forEach(stock => {
        const itemBuy = stock.avgPrice * stock.quantity;
        const itemEval = stock.currentPrice * stock.quantity;
        totalBuy += itemBuy;
        totalEval += itemEval;

        const profit = itemEval - itemBuy;
        const returnRate = itemBuy > 0 ? (profit / itemBuy) * 100 : 0;
        const isUp = profit >= 0;
        const trendClass = isUp ? 'up' : 'down';
        const trendSign = isUp ? '+' : '';

        const itemCard = document.createElement('div');
        itemCard.className = 'portfolio-item-card';
        itemCard.innerHTML = `
            <div class="portfolio-item-header">
                <span class="portfolio-item-name">${stock.name}</span>
                <span class="portfolio-item-code">${stock.code}</span>
            </div>
            <div class="portfolio-item-prices">
                <span>평단: ${stock.avgPrice.toLocaleString()}원</span>
                <span>현재: ${stock.currentPrice.toLocaleString()}원</span>
            </div>
            <div class="portfolio-item-prices">
                <span class="portfolio-item-qty">보유: ${stock.quantity}주</span>
            </div>
            <div class="portfolio-item-profit-row">
                <span class="portfolio-item-eval">${itemEval.toLocaleString()}원</span>
                <span class="portfolio-item-return ${trendClass}">${trendSign}${returnRate.toFixed(2)}%</span>
            </div>
        `;
        listContainer.appendChild(itemCard);
    });

    const totalProfit = totalEval - totalBuy;
    const totalReturnRate = totalBuy > 0 ? (totalProfit / totalBuy) * 100 : 0;
    const isTotalUp = totalProfit >= 0;
    
    const profitEl = document.getElementById('portfolio-total-profit');
    if (profitEl) {
        profitEl.className = isTotalUp ? 'up' : 'down';
        profitEl.textContent = `${isTotalUp ? '+' : ''}${totalProfit.toLocaleString()}원 (${isTotalUp ? '+' : ''}${totalReturnRate.toFixed(2)}%)`;
    }

    const buyEl = document.getElementById('portfolio-total-buy');
    if (buyEl) buyEl.textContent = `${totalBuy.toLocaleString()}원`;

    const evalEl = document.getElementById('portfolio-total-eval');
    if (evalEl) evalEl.textContent = `${totalEval.toLocaleString()}원`;

    // Trigger dynamic AI Investment Advice updates
    updateAIAdvice();
}

// Generate dynamic AI & Market Expert investment advice
function updateAIAdvice() {
    const adviceEl = document.getElementById('portfolio-ai-advice-text');
    const financeAdviceEl = document.getElementById('portfolio-finance-advice-text');
    if (!adviceEl) return;

    let totalBuy = 0;
    let totalEval = 0;
    
    state.portfolio.forEach(stock => {
        totalBuy += stock.avgPrice * stock.quantity;
        totalEval += stock.currentPrice * stock.quantity;
    });

    const profit = totalEval - totalBuy;
    const returnRate = totalBuy > 0 ? (profit / totalBuy) * 100 : 0;

    const sec = state.portfolio.find(s => s.code === '005930');
    const hynix = state.portfolio.find(s => s.code === '000660');
    
    const secPrice = sec ? sec.currentPrice : 77800;
    const hynixPrice = hynix ? hynix.currentPrice : 204500;

    let adviceText = "";

    if (returnRate >= 5) {
        const recommendations = [
            `현재 포트폴리오 수익률(+${returnRate.toFixed(1)}%)이 매우 양호합니다. 삼성전자(${secPrice.toLocaleString()}원)의 고성능 HBM 엔비디아 공급망 진입 가속화와 SK하이닉스(${hynixPrice.toLocaleString()}원)의 독보적 지위를 바탕으로 '강력 보유' 단계를 유지하시길 추천합니다.`,
            `반도체 경기 상승 사이클이 견조합니다. SK하이닉스(${hynixPrice.toLocaleString()}원)의 고부가 메모리 점유율을 믿고 홀딩하되, 상대적으로 저평가된 삼성전자의 추가 조정 국면을 중장기적 수량 확보 기회로 삼으시면 좋습니다.`,
            `AI 반도체 인프라 수요가 탄탄해 장기 투자 가치가 높습니다. 삼성전자(${secPrice.toLocaleString()}원)와 SK하이닉스의 3분기 어닝 서프라이즈 모멘텀이 예상되므로, 단기 실현보다는 긴 호흡의 투자를 조언합니다.`
        ];
        adviceText = recommendations[Math.floor(Date.now() / 86400000) % recommendations.length];
    } else if (returnRate <= -5) {
        const recommendations = [
            `현재 일시적인 박스권 눌림목으로 하락 조정이 나타났으나 반도체 상승 모멘텀은 유효합니다. SK하이닉스(${hynixPrice.toLocaleString()}원)의 HBM3E 공급난 속에서 패닉 셀링은 지양하고 삼성전자(${secPrice.toLocaleString()}원) 평단가 완화를 위한 분할 매수를 추천합니다.`,
            `전체 주가 지수의 흔들림에 따른 동반 하락 성격이 짙습니다. 두 기업의 펀더멘탈은 굳건하므로 감정적 매도보다는 비중을 유지한 채 3분기 메모리 단가 인상 여부를 모니터링하며 인내할 시기입니다.`,
            `삼성전자(${secPrice.toLocaleString()}원)의 파운드리 다변화와 SK하이닉스(${hynixPrice.toLocaleString()}원)의 점유율 수성이 기대되므로, 현재의 평가손실구간은 중장기 관점에서의 저점 매수 기회로 변모할 가능성이 큽니다.`
        ];
        adviceText = recommendations[Math.floor(Date.now() / 86400000) % recommendations.length];
    } else {
        const recommendations = [
            `수익률(${returnRate.toFixed(1)}%)이 보합세인 박스권 장세입니다. 삼성전자(${secPrice.toLocaleString()}원)는 안정적인 하방 경직성을 유지 중이며 SK하이닉스(${hynixPrice.toLocaleString()}원)는 20만원선 안착을 시도하고 있으니 추가 행동 없이 '관망(Hold)'을 제안합니다.`,
            `반도체 투톱의 펀더멘탈은 탄탄하나 글로벌 매크로 지표 변동성이 상존합니다. 무리한 비중 확대보다 매일 수집되는 반도체 뉴스 트렌드를 추종하며 월말 가계부 여유 자금 범위 내에서 분할 적립식 매수를 유지하세요.`,
            `삼성전자(${secPrice.toLocaleString()}원)의 차세대 패키징 확대와 SK하이닉스(${hynixPrice.toLocaleString()}원)의 신규 팹 인프라 투자는 장기적 성장 신호입니다. 시세에 연연하기보다 목표 투자 기한을 지키며 대응하시기 바랍니다.`
        ];
        adviceText = recommendations[Math.floor(Date.now() / 86400000) % recommendations.length];
    }

    adviceEl.textContent = adviceText;

    // --- Asset & Debt Diagnostic Advice ---
    if (financeAdviceEl) {
        const debtRatio = state.totalAssets > 0 ? (state.totalLoans / state.totalAssets) * 100 : 0;
        const netAsset = state.totalAssets - state.totalLoans;
        let financeText = "";

        if (debtRatio >= 50) {
            const advicePool = [
                `현재 자산 대비 대출 비중(${debtRatio.toFixed(0)}%)이 위험 수준인 '고레버리지 재무 구조'입니다. 신규 주식 매수나 포트폴리오 확장은 자제하시고, 매달 발생하는 가계부 잉여금(순 저축액)의 80% 이상을 부채 상환 재원으로 최우선 배분하십시오.`,
                `이자 상환 부담이 가중될 수 있는 비중입니다. 포트폴리오 평가금액보다 대출금 상환을 통한 이자 비용 절감이 확실한 연 복리 수익을 얻는 지름길입니다. 비상금 300만원을 남기고 적극적인 부채 감소(Deleveraging)에 돌입하세요.`,
                `총자산 중 부채가 반 이상을 차지하고 있어 시장 급락 시 심리적 압박이 매우 클 수 있습니다. 주식의 추가 추가매수(물타기)보다 금리 변동성에 대비한 원금 중도 상환 계획을 우선 수립하길 강력 조언합니다.`
            ];
            financeText = advicePool[Math.floor(Date.now() / 86400000) % advicePool.length];
        } else if (debtRatio >= 20 && debtRatio < 50) {
            const advicePool = [
                `대출 비중(${debtRatio.toFixed(0)}%)이 적정 제어권 내에 머무르고 있는 레버리지 조율 국면입니다. 대출 만기 시점과 금리 조건을 검토하여 일부 원리금을 균등 상환하시고, 가계부 잉여 현금 흐름의 5:5 비율로 반도체 우량 주식을 분할 적립해 나가는 중립적 성장 모델이 좋습니다.`,
                `자산 대비 대출 비중이 양호한 편입니다. 다만, 향후 금리 인상 사이클에 따른 마진 압박을 피하기 위해 신규 신용대출을 통한 무리한 투자는 삼가며, 정기적인 예적금으로 안정적 버퍼 자산을 15% 정도 확충할 것을 추천합니다.`,
                `순자산(${netAsset.toLocaleString()}원) 구조가 무난합니다. 매월 대출 이자를 정상 납입하면서도, 시장이 큰 폭으로 조정을 받을 때(삼성전자 낙폭 과대 등) 한정으로 여유 자금을 주식 포트폴리오에 소액 편입하는 스마트 매칭을 추천합니다.`
            ];
            financeText = advicePool[Math.floor(Date.now() / 86400000) % advicePool.length];
        } else {
            const advicePool = [
                `자산 대비 대출 비중이 ${debtRatio.toFixed(0)}%로 극히 우수한 '최상위 재무 건전성' 상태입니다. 이자 비용 유출이 미미하므로, 이달의 순 저축액 및 여유 현금을 매월 삼성전자/SK하이닉스 적립식 매수에 공격적으로 집중하여 자산 스노우볼을 굴리기에 아주 적기입니다.`,
                `순자산(${netAsset.toLocaleString()}원) 구조가 매우 튼튼한 무차입 경영에 가깝습니다. 대출 이자에 대한 재무적 압박이 없기 때문에, 시장이 흔들려 변동성이 심해지는 시점마다 오히려 반도체 투톱 주식의 저점 수량 확보 기회로 자신 있게 대응하셔도 무방합니다.`,
                `부채 리스크가 사실상 없는 건강한 자산 구조입니다. 주식 평가액 비율을 총자산의 20~30%선까지 서서히 상향 조정해도 안정성이 흔들리지 않는 튼튼한 체력이므로, 연금저축 및 절세 계좌를 활용한 적극적 투자를 추천합니다.`
            ];
            financeText = advicePool[Math.floor(Date.now() / 86400000) % advicePool.length];
        }

        financeAdviceEl.textContent = financeText;
    }
}

// Render general news (Society, Economy, World)
async function renderGeneralNews() {
    const newsContainer = document.getElementById('general-news-list');
    if (!newsContainer) return;
    
    // Set fallback/default mock data first
    const generalNews = [
        { tag: 'society', tagK: '사회', title: '행안부, 전국 폭염 위기경보 \'경계\' 상향… 살수차 동원 및 폭염 취약 계층 돌봄 대폭 강화', source: 'KBS 뉴스', time: '15분 전' },
        { tag: 'economy', tagK: '경제', title: '한은 금통위, 하반기 추가 물가 안정 추세 확인 시 시기별 금리 인하 검토 가능성 시사', source: '연합인포맥스', time: '40분 전' },
        { tag: 'world', tagK: '세계', title: '미국 연준(Fed), 인플레이션 2% 목표 도달 신뢰 시까지 고금리 유지 기조 재확인', source: '연합뉴스', time: '2시간 전' }
    ];

    const drawNews = (newsList) => {
        newsContainer.innerHTML = '';
        newsList.forEach(news => {
            const item = document.createElement('div');
            item.className = 'news-item';
            item.innerHTML = `
                <span class="news-item-title" style="cursor: pointer;" onclick="if('${news.link || ''}') window.open('${news.link}', '_blank')">${news.title}</span>
                <div class="news-item-meta">
                    <span class="news-tag ${news.tag}">${news.tagK}</span>
                    <span>${news.source} · ${news.time}</span>
                </div>
            `;
            newsContainer.appendChild(item);
        });
    };

    drawNews(generalNews); // Initial draw with default data

    // Asynchronously fetch real live Google News headlines!
    const corsProxy = 'https://corsproxy.io/?url=';
    const rssUrls = {
        society: 'https://news.google.com/rss/headlines/section/topic/NATION?hl=ko&gl=KR&ceid=KR:ko',
        economy: 'https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=ko&gl=KR&ceid=KR:ko',
        world: 'https://news.google.com/rss/headlines/section/topic/WORLD?hl=ko&gl=KR&ceid=KR:ko'
    };

    const fetchSingleTopic = async (tag, tagK, url) => {
        try {
            const res = await fetch(corsProxy + encodeURIComponent(url));
            if (!res.ok) return null;
            const text = await res.text();
            const xml = new DOMParser().parseFromString(text, 'text/xml');
            const item = xml.querySelector('item');
            if (item) {
                const rawTitle = item.querySelector('title').textContent;
                const source = item.querySelector('source') ? item.querySelector('source').textContent : '뉴스';
                const link = item.querySelector('link').textContent;
                const pubDateStr = item.querySelector('pubDate').textContent;

                let title = rawTitle;
                const dashIdx = rawTitle.lastIndexOf(' - ');
                if (dashIdx !== -1) title = rawTitle.substring(0, dashIdx);

                const diffMs = new Date() - new Date(pubDateStr);
                const diffMins = Math.floor(diffMs / 60000);
                let time = '방금 전';
                if (diffMins >= 60) {
                    const diffHours = Math.floor(diffMins / 60);
                    time = `${diffHours}시간 전`;
                } else if (diffMins > 0) {
                    time = `${diffMins}분 전`;
                }

                return { tag, tagK, title, source, time, link };
            }
        } catch (err) {
            console.warn(`Failed to fetch live RSS for ${tag}:`, err);
        }
        return null;
    };

    try {
        const liveResults = await Promise.all([
            fetchSingleTopic('society', '사회', rssUrls.society),
            fetchSingleTopic('economy', '경제', rssUrls.economy),
            fetchSingleTopic('world', '세계', rssUrls.world)
        ]);

        const finalNews = [];
        // Map back to default fallback if any live fetch fails
        if (liveResults[0]) finalNews.push(liveResults[0]); else finalNews.push(generalNews[0]);
        if (liveResults[1]) finalNews.push(liveResults[1]); else finalNews.push(generalNews[1]);
        if (liveResults[2]) finalNews.push(liveResults[2]); else finalNews.push(generalNews[2]);

        drawNews(finalNews);
    } catch (e) {
        console.error('Failed to resolve live news:', e);
    }
}

// Render today's weather and weekly weather forecast (Live weather data!)
async function renderWeather() {
    const weeklyContainer = document.getElementById('weekly-forecast-container');
    if (!weeklyContainer) return;

    // Set fallback default weekly forecast data
    const weeklyData = [
        { day: '수', icon: 'cloud-sun', temp: '18°/26°' },
        { day: '목', icon: 'cloud-rain', temp: '17°/22°' },
        { day: '금', icon: 'sun', temp: '19°/28°' },
        { day: '토', icon: 'sun', temp: '20°/29°' },
        { day: '일', icon: 'cloud', temp: '19°/25°' }
    ];

    const drawWeekly = (forecast) => {
        weeklyContainer.innerHTML = '';
        forecast.forEach(data => {
            const dayCard = document.createElement('div');
            dayCard.className = 'weekly-day-card';
            dayCard.innerHTML = `
                <span class="day-name">${data.day}</span>
                <i data-lucide="${data.icon}"></i>
                <span class="weekly-temp">${data.temp}</span>
            `;
            weeklyContainer.appendChild(dayCard);
        });
        lucide.createIcons();
    };

    drawWeekly(weeklyData); // Initial draw with default mock data

    // Fetch real-time weather from wttr.in for Seoul
    try {
        const response = await fetch('https://wttr.in/Seoul?format=j1');
        if (!response.ok) return;
        const data = await response.json();

        // Update Today's weather DOM elements
        const current = data.current_condition[0];
        const temp = current.temp_C;
        const humidity = current.humidity;
        const wind = (parseFloat(current.windspeedKmph) / 3.6).toFixed(1); // Convert km/h to m/s
        
        // Guess rain probability based on precipitation or weather code
        const precip = parseFloat(current.precipMM) || 0;
        const rainProb = precip > 2 ? '90%' : precip > 0 ? '50%' : '10%';

        const translateWeatherDesc = (desc) => {
            desc = desc.toLowerCase();
            if (desc.includes('sunny') || desc.includes('clear')) return '맑고 쾌청한 하늘';
            if (desc.includes('partly cloudy')) return '구름 조금 낀 흐린 하늘';
            if (desc.includes('cloudy') || desc.includes('overcast')) return '흐린 날씨';
            if (desc.includes('rain') || desc.includes('drizzle') || desc.includes('shower')) return '비가 내리는 날';
            if (desc.includes('snow') || desc.includes('sleet')) return '눈이 내리는 날';
            if (desc.includes('thunder')) return '천둥 번개 동반';
            return '은은한 수채화빛 하늘';
        };

        const getWeatherIconClass = (desc) => {
            desc = desc.toLowerCase();
            if (desc.includes('sunny') || desc.includes('clear')) return 'sun';
            if (desc.includes('partly cloudy')) return 'cloud-sun';
            if (desc.includes('cloudy') || desc.includes('overcast')) return 'cloud';
            if (desc.includes('rain') || desc.includes('drizzle') || desc.includes('shower')) return 'cloud-rain';
            if (desc.includes('snow') || desc.includes('sleet')) return 'snowflake';
            if (desc.includes('thunder')) return 'cloud-lightning';
            return 'cloud-sun';
        };

        const todayDesc = translateWeatherDesc(current.weatherDesc[0].value);
        const todayIcon = getWeatherIconClass(current.weatherDesc[0].value);

        // Update elements
        document.getElementById('today-temp').textContent = `${temp}°C`;
        document.getElementById('today-weather-desc').textContent = todayDesc;
        document.getElementById('today-humidity').textContent = `${humidity}%`;
        document.getElementById('today-wind').textContent = `${wind} m/s`;
        document.getElementById('today-rain-prob').textContent = rainProb;

        const largeIconContainer = document.getElementById('today-weather-icon');
        if (largeIconContainer) {
            largeIconContainer.setAttribute('data-lucide', todayIcon);
        }

        // Parse 5-day forecast
        const daysOfWeek = ['일', '월', '화', '수', '목', '금', '토'];
        const liveWeekly = [];
        data.weather.slice(1, 6).forEach(w => {
            const dateObj = new Date(w.date);
            const dayName = daysOfWeek[dateObj.getDay()];
            const maxTemp = w.maxtempC;
            const minTemp = w.mintempC;
            // Get weather icon from mid-day hourly point
            const midDayDesc = w.hourly[4] ? w.hourly[4].weatherDesc[0].value : w.hourly[0].weatherDesc[0].value;
            const dayIcon = getWeatherIconClass(midDayDesc);
            liveWeekly.push({ day: dayName, icon: dayIcon, temp: `${minTemp}°/${maxTemp}°` });
        });

        drawWeekly(liveWeekly);
    } catch (e) {
        console.warn('Failed to fetch live weather data:', e);
    }
}

function drawSparkline(canvasId, dataPoints, isUp) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    // Scale for high DPI
    const dpr = window.devicePixelRatio || 1;
    const width = 60;
    const height = 25;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, height);

    const min = Math.min(...dataPoints);
    const max = Math.max(...dataPoints);
    const range = max - min === 0 ? 1 : max - min;

    const padding = 2;
    const usableHeight = height - (padding * 2);

    ctx.beginPath();
    ctx.lineWidth = 1.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = isUp ? 'var(--color-expense)' : 'var(--color-schedule)';

    dataPoints.forEach((val, i) => {
        const x = (i / (dataPoints.length - 1)) * width;
        const normalizedY = (val - min) / range;
        const y = height - padding - (normalizedY * usableHeight);
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    ctx.stroke();

    // Fill underneath sparkline
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    if (isUp) {
        gradient.addColorStop(0, 'var(--color-expense-bg)');
        gradient.addColorStop(1, 'rgba(196, 140, 140, 0)');
    } else {
        gradient.addColorStop(0, 'var(--color-schedule-bg)');
        gradient.addColorStop(1, 'rgba(140, 162, 196, 0)');
    }
    ctx.fillStyle = gradient;
    ctx.fill();
}

// 6. User Event Listeners Setup
function setupEventListeners() {
    // Tab Navigation
    const navTabs = document.querySelectorAll('.nav-tab');
    navTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            navTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const tabName = tab.dataset.tab;
            state.activeTab = tabName;
            
            const dashTab = document.getElementById('dashboard-tab-content');
            const diaryTab = document.getElementById('diary-tab-content');
            const investTab = document.getElementById('invest-tab-content');
            
            if (tabName === 'dashboard') {
                dashTab.style.display = 'block';
                diaryTab.style.display = 'none';
                investTab.style.display = 'none';
                renderAll(); // Re-render charts
            } else if (tabName === 'diary') {
                dashTab.style.display = 'none';
                diaryTab.style.display = 'block';
                investTab.style.display = 'none';
                renderDiaries();
            } else if (tabName === 'invest') {
                dashTab.style.display = 'none';
                diaryTab.style.display = 'none';
                investTab.style.display = 'block';
                renderInvestTab();
            }
        });
    });

    // Diary Search
    const diarySearch = document.getElementById('diary-search-input');
    if (diarySearch) {
        diarySearch.addEventListener('input', (e) => {
            renderDiaries(e.target.value.trim());
        });
    }

    // New Diary Button
    const newDiaryBtn = document.getElementById('new-diary-btn');
    if (newDiaryBtn) {
        newDiaryBtn.addEventListener('click', () => {
            clearDiaryForm();
        });
    }

    // Delete Diary Detail Button
    const deleteDiaryDetailBtn = document.getElementById('delete-diary-detail-btn');
    if (deleteDiaryDetailBtn) {
        deleteDiaryDetailBtn.addEventListener('click', () => {
            const id = document.getElementById('diary-id-input').value;
            if (id && confirm('이 일기를 정말 삭제하시겠습니까?')) {
                deleteDiary(id);
            }
        });
    }

    // Diary Form Submit
    const diaryForm = document.getElementById('diary-form');
    if (diaryForm) {
        diaryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const id = document.getElementById('diary-id-input').value;
            const date = document.getElementById('diary-date-input').value;
            const mood = document.querySelector('input[name="diaryMood"]:checked').value;
            const title = document.getElementById('diary-title-input').value.trim();
            const content = document.getElementById('diary-content-input').value.trim();
            
            if (!date || !title || !content) return;
            
            const diaryData = {
                id: id || 'diary-' + Date.now().toString(),
                date,
                mood,
                title,
                content
            };
            
            if (id) {
                // Edit existing
                const idx = state.diaries.findIndex(d => d.id === id);
                if (idx !== -1) {
                    state.diaries[idx] = diaryData;
                }
            } else {
                // Add new
                state.diaries.push(diaryData);
            }
            
            saveState();
            renderDiaries();
            clearDiaryForm();
            alert('일기가 성공적으로 저장되었습니다! 📝');
        });
    }

    // Theme Toggle
    const themeBtn = document.getElementById('theme-toggle-btn');
    themeBtn.addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', state.theme);
        saveState();
        renderAll();
    });

    // Calendar Navigation
    document.getElementById('prev-month-btn').addEventListener('click', () => {
        state.currentMonth--;
        if (state.currentMonth < 0) {
            state.currentMonth = 11;
            state.currentYear--;
        }
        renderAll();
    });

    document.getElementById('next-month-btn').addEventListener('click', () => {
        state.currentMonth++;
        if (state.currentMonth > 11) {
            state.currentMonth = 0;
            state.currentYear++;
        }
        renderAll();
    });

    document.getElementById('today-btn').addEventListener('click', () => {
        const today = new Date();
        state.currentYear = today.getFullYear();
        state.currentMonth = today.getMonth();
        state.selectedDate = today.toISOString().split('T')[0];
        renderAll();
    });

    // Budget Target Input
    document.getElementById('update-budget-btn').addEventListener('click', () => {
        const val = parseInt(document.getElementById('monthly-budget-input').value, 10);
        if (!isNaN(val) && val >= 0) {
            state.budget = val;
            saveState();
            updateStatsAndCharts();
        }
    });

    // Total Assets Input
    document.getElementById('update-assets-btn').addEventListener('click', () => {
        const val = parseInt(document.getElementById('total-assets-input').value, 10);
        if (!isNaN(val) && val >= 0) {
            state.totalAssets = val;
            saveState();
            updateStatsAndCharts();
            updateAIAdvice();
        }
    });

    // Total Loans Input
    document.getElementById('update-loans-btn').addEventListener('click', () => {
        const val = parseInt(document.getElementById('total-loans-input').value, 10);
        if (!isNaN(val) && val >= 0) {
            state.totalLoans = val;
            saveState();
            updateStatsAndCharts();
            updateAIAdvice();
        }
    });

    // Reset Data Button (Clear mock data to start fresh)
    document.getElementById('reset-all-data-btn').addEventListener('click', () => {
        if (confirm('모든 가계부 내역과 설정을 지우고 깨끗하게 내 정보로 새로 시작하시겠습니까?\n(보유 주식 포트폴리오는 유지됩니다.)')) {
            state.events = [];
            state.budget = 1500000;
            state.totalAssets = 0;
            state.totalLoans = 0;
            saveState();
            
            // Sync DOM inputs
            document.getElementById('monthly-budget-input').value = state.budget;
            document.getElementById('total-assets-input').value = state.totalAssets;
            document.getElementById('total-loans-input').value = state.totalLoans;
            
            renderAll();
            updateAIAdvice();
            alert('초기 가계부 데이터가 모두 비워졌습니다. 이제 본인의 실제 수입, 지출, 일정을 자유롭게 추가해 보세요! 🌱');
        }
    });

    // Modal Control Opening
    const modal = document.getElementById('event-modal');
    const openModalBtn = document.getElementById('open-add-event-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const cancelModalBtn = document.getElementById('cancel-modal-btn');
    const eventForm = document.getElementById('event-form');

    openModalBtn.addEventListener('click', () => {
        // Preset form values
        document.getElementById('event-date-input').value = state.selectedDate;
        document.getElementById('event-title-input').value = '';
        document.getElementById('event-amount-input').value = '';
        document.getElementById('event-desc-input').value = '';
        document.getElementById('event-time-input').value = '';
        document.getElementById('event-exercise-input').value = '';
        document.getElementById('event-recurring-checkbox').checked = false;
        
        // Reset tabs to schedule default
        setModalFormType('schedule');
        modal.classList.add('active');
    });

    const closeModal = () => modal.classList.remove('active');
    closeModalBtn.addEventListener('click', closeModal);
    cancelModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Modal Form Tab Switcher Click Handler
    const tabs = document.querySelectorAll('.type-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const type = tab.querySelector('input').value;
            setModalFormType(type);
        });
    });

    // Form Submit Save logic
    eventForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const type = document.querySelector('input[name="eventType"]:checked').value;
        const date = document.getElementById('event-date-input').value;
        const title = document.getElementById('event-title-input').value.trim();
        const amount = parseInt(document.getElementById('event-amount-input').value, 10) || 0;
        const category = document.getElementById('event-category-input').value;
        const recurring = document.getElementById('event-recurring-checkbox').checked;
        const time = document.getElementById('event-time-input').value;
        const desc = document.getElementById('event-desc-input').value.trim();
        const exerciseTime = parseInt(document.getElementById('event-exercise-input').value, 10) || 0;

        if (!title) return;

        const newEvent = {
            id: Date.now().toString(),
            type,
            date,
            title,
            amount: type === 'schedule' ? 0 : amount,
            category: type === 'schedule' ? '일정' : category,
            recurring: type === 'expense' ? recurring : false,
            time,
            desc,
            exerciseTime: type === 'schedule' ? exerciseTime : 0
        };

        state.events.push(newEvent);
        saveState();
        
        // Synchronize calendar view to year/month of added event
        const [y, m, d] = date.split('-').map(Number);
        state.currentYear = y;
        state.currentMonth = m - 1;
        state.selectedDate = date;

        renderAll();
        closeModal();
    });

    // Logout Action
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm('로그아웃 하시겠습니까?')) {
                sessionStorage.removeItem('srp_session');
                window.location.href = 'login.html';
            }
        });
    }

    // Share Planner Link Action
    const shareLinkBtn = document.getElementById('share-link-btn');
    if (shareLinkBtn) {
        shareLinkBtn.addEventListener('click', () => {
            const tunnelUrl = 'https://soft-houses-fry.loca.lt';
            navigator.clipboard.writeText(tunnelUrl).then(() => {
                alert('카카오톡 공유용 인터넷 링크가 클립보드에 성공적으로 복사되었습니다! 📋\n\n🔗 복사된 주소: ' + tunnelUrl + '\n\n카카오톡방에 붙여넣기(Ctrl+V)하여 가족 및 친구들과 대시보드를 공유해 보세요.\n(⚠️ 최초 접속 시 "Click to Continue" 파란 버튼을 누르시면 연결됩니다!)');
            }).catch(err => {
                console.error('Failed to copy text: ', err);
                alert('복사에 실패했습니다. 다음 주소를 복사해 주세요: ' + tunnelUrl);
            });
        });
    }
}

// Adjust Modal Form Inputs based on Event Type Select
function setModalFormType(type) {
    const finFieldsRow = document.getElementById('financial-fields-row');
    const recCheckbox = document.getElementById('recurring-checkbox-group');
    const catSelect = document.getElementById('event-category-input');
    const titleLabel = document.getElementById('title-label');
    const amountInput = document.getElementById('event-amount-input');
    const exerciseFieldsRow = document.getElementById('exercise-fields-row');
    
    // Check radio buttons inside DOM
    document.querySelector(`input[value="${type}"]`).checked = true;
    document.querySelectorAll('.type-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.classList.contains(type)) tab.classList.add('active');
    });

    if (type === 'schedule') {
        finFieldsRow.style.display = 'none';
        exerciseFieldsRow.style.display = 'block';
        titleLabel.textContent = '일정명';
        amountInput.required = false;
    } else {
        finFieldsRow.style.display = 'block';
        exerciseFieldsRow.style.display = 'none';
        amountInput.required = true;
        titleLabel.textContent = '내역명';
        
        // Render corresponding categories
        catSelect.innerHTML = '';
        categories[type].forEach(cat => {
            const opt = document.createElement('option');
            opt.value = cat;
            opt.textContent = cat;
            catSelect.appendChild(opt);
        });

        // recurring checkbox is only for expenses
        if (type === 'expense') {
            recCheckbox.style.display = 'block';
        } else {
            recCheckbox.style.display = 'none';
        }
    }
}

// Generate & Render monthly major schedules bar under calendar header
function renderMajorSchedules() {
    const listContainer = document.getElementById('calendar-major-schedules-list');
    if (!listContainer) return;
    listContainer.innerHTML = '';

    // Filter schedule events for current year & month
    const monthSchedules = state.events.filter(evt => {
        if (evt.type !== 'schedule') return false;
        const [y, m, d] = evt.date.split('-').map(Number);
        return y === state.currentYear && m === (state.currentMonth + 1);
    });

    // Sort by date
    monthSchedules.sort((a, b) => a.date.localeCompare(b.date));

    if (monthSchedules.length === 0) {
        const noEvent = document.createElement('span');
        noEvent.className = 'no-major-schedule';
        noEvent.textContent = '이번 달에 등록된 주요 일정이 없습니다.';
        listContainer.appendChild(noEvent);
    } else {
        monthSchedules.forEach(evt => {
            const [y, m, d] = evt.date.split('-').map(Number);
            const tag = document.createElement('span');
            tag.className = 'major-schedule-tag';
            tag.innerHTML = `<i data-lucide="check-square" style="width: 12px; height: 12px; margin-right: 4px;"></i>${evt.title} (${m}/${d})`;
            
            // Interaction: select date and show timeline
            tag.addEventListener('click', () => {
                state.selectedDate = evt.date;
                renderCalendar();
                renderTimeline();
            });
            listContainer.appendChild(tag);
        });
        lucide.createIcons();
    }
}

// Calculate and render total exercise time for the current visible month
function renderTotalExerciseTime() {
    const textEl = document.getElementById('calendar-total-exercise-text');
    if (!textEl) return;

    // Filter schedule events for the current month
    const monthSchedules = state.events.filter(evt => {
        if (evt.type !== 'schedule') return false;
        const [y, m, d] = evt.date.split('-').map(Number);
        return y === state.currentYear && m === (state.currentMonth + 1);
    });

    // Sum exerciseTime
    let totalMinutes = 0;
    monthSchedules.forEach(evt => {
        totalMinutes += evt.exerciseTime || 0;
    });

    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;

    textEl.textContent = `${hours}시간 ${mins}분`;
}

// Empathy-driven positive statements to show in the header
const positiveQuotes = [
    "오늘도 당신의 소중한 하루가 따뜻하고 반짝반짝 빛나길 응원합니다! ✨",
    "포기하지 않고 한 걸음씩 나아가는 당신의 모든 도전을 열렬히 응원해요. 🌱",
    "오늘이라는 빈 도화지 위에 모네의 수채화처럼 아름다운 이야기를 그려보세요. 🎨",
    "당신은 생각보다 훨씬 더 단단하고 멋진 사람입니다. 힘내세요! 💪",
    "오늘 하루도 작은 행복들이 당신의 곁에 가득 채워지길 소망합니다. 🌸",
    "매 순간 최선을 다하는 당신에게, 오늘도 눈부신 성취가 선물처럼 찾아올 거예요. 🎁",
    "긍정적인 생각이 긍정적인 내일을 부릅니다. 가벼운 미소와 함께 시작해 봐요! 😊",
    "당신의 존재만으로도 이미 누군가에게는 커다란 위로이자 기쁨입니다. 하트 발송! ❤️",
    "오늘도 어제보다 더 성장할 당신을 믿습니다. 차분하게 파이팅! 🚀",
    "때로는 천천히 걷는 것이 가장 멀리 가는 방법이기도 합니다. 여유로운 하루 되세요. ☕",
    "행복은 멀리 있지 않아요. 오늘 마주할 작은 일상 속에서 감사함을 찾아보세요. ☘️",
    "당신의 멋진 금융 파트너로서, 오늘도 스마트하고 현명한 재무 선택을 지지합니다! 📈",
    "숨을 깊이 들이쉬고, 오늘도 긍정의 에너지를 가득 안고 출발해 볼까요? 🌟"
];

// Display a positive quote changing daily
function renderTodayQuote() {
    const quoteEl = document.getElementById('today-quote-text');
    if (!quoteEl) return;

    // Use current day of the year to cycle through quotes so it changes every morning
    const today = new Date();
    const start = new Date(today.getFullYear(), 0, 0);
    const diff = today - start;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    const index = dayOfYear % positiveQuotes.length;

    quoteEl.textContent = positiveQuotes[index];
}

// --- Diary Feature Logic Functions ---

// Render diary items list (left column)
function renderDiaries(filterQuery = '') {
    const listContainer = document.getElementById('diary-items-list');
    if (!listContainer) return;

    listContainer.innerHTML = '';

    // Filter and Sort diaries (newest date first)
    let filtered = [...state.diaries];
    if (filterQuery) {
        const query = filterQuery.toLowerCase();
        filtered = filtered.filter(d => 
            d.title.toLowerCase().includes(query) || 
            d.content.toLowerCase().includes(query)
        );
    }
    filtered.sort((a, b) => b.date.localeCompare(a.date));

    if (filtered.length === 0) {
        listContainer.innerHTML = `
            <div class="diary-empty-state">
                <i data-lucide="book-open"></i>
                <p>${filterQuery ? '검색 결과와 일치하는 일기가 없습니다.' : '작성된 일기나 메모가 없습니다.'}</p>
                <span>첫 번째 일기를 작성해 보세요!</span>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    const currentId = document.getElementById('diary-id-input').value;

    filtered.forEach(diary => {
        const item = document.createElement('div');
        item.className = 'diary-item';
        if (diary.id === currentId) {
            item.classList.add('selected');
        }

        const moodEmoji = getMoodEmoji(diary.mood);
        const [y, m, d] = diary.date.split('-').map(Number);
        
        // Take first 60 chars as snippet
        const snippet = diary.content.length > 65 ? diary.content.substring(0, 60) + '...' : diary.content;

        item.innerHTML = `
            <div class="diary-item-emoji">${moodEmoji}</div>
            <div class="diary-item-content">
                <div class="diary-item-header">
                    <span class="diary-item-title">${diary.title}</span>
                    <span class="diary-item-date">${m}월 ${d}일</span>
                </div>
                <p class="diary-item-snippet">${snippet}</p>
            </div>
            <button class="diary-item-delete-btn" data-id="${diary.id}" title="삭제" aria-label="삭제">
                <i data-lucide="trash-2"></i>
            </button>
        `;

        // Click diary to view details and edit
        item.addEventListener('click', (e) => {
            // If delete button clicked, ignore
            if (e.target.closest('.diary-item-delete-btn')) return;
            selectDiary(diary);
            // Highlight active selection
            document.querySelectorAll('.diary-item').forEach(el => el.classList.remove('selected'));
            item.classList.add('selected');
        });

        // Delete button inside list
        item.querySelector('.diary-item-delete-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            if (confirm('이 일기를 정말 삭제하시겠습니까?')) {
                deleteDiary(diary.id);
            }
        });

        listContainer.appendChild(item);
    });

    lucide.createIcons();
}

// Select a diary item to load into the editor form (right column)
function selectDiary(diary) {
    document.getElementById('diary-id-input').value = diary.id;
    document.getElementById('diary-date-input').value = diary.date;
    document.getElementById('diary-title-input').value = diary.title;
    document.getElementById('diary-content-input').value = diary.content;

    // Check mood radio button
    const moodRadio = document.querySelector(`input[name="diaryMood"][value="${diary.mood}"]`);
    if (moodRadio) moodRadio.checked = true;

    // Change title and show delete button
    document.getElementById('diary-editor-title').textContent = '일기 보기 및 수정';
    document.getElementById('delete-diary-detail-btn').style.display = 'inline-flex';
}

// Reset right editor form to "New Diary" state
function clearDiaryForm() {
    document.getElementById('diary-id-input').value = '';
    // Set default date to today
    const todayStr = new Date().toISOString().split('T')[0];
    document.getElementById('diary-date-input').value = todayStr;
    document.getElementById('diary-title-input').value = '';
    document.getElementById('diary-content-input').value = '';

    // Reset mood to smile
    const smileRadio = document.querySelector('input[name="diaryMood"][value="smile"]');
    if (smileRadio) smileRadio.checked = true;

    // Reset title and hide delete button
    document.getElementById('diary-editor-title').textContent = '오늘의 일기 쓰기';
    document.getElementById('delete-diary-detail-btn').style.display = 'none';

    // Remove list selection styling
    document.querySelectorAll('.diary-item').forEach(el => el.classList.remove('selected'));
}

// Delete a diary item
function deleteDiary(id) {
    state.diaries = state.diaries.filter(d => d.id !== id);
    saveState();
    
    const currentId = document.getElementById('diary-id-input').value;
    if (currentId === id) {
        clearDiaryForm();
    }
    
    renderDiaries();
}

// Mapping mood string to emoji
function getMoodEmoji(mood) {
    const emojis = {
        smile: '😊',
        happy: '🥰',
        neutral: '😐',
        sad: '😢',
        tired: '🥱'
    };
    return emojis[mood] || '😊';
}

// --- Investment Tab Feature Logic ---
let investChart = null;

// Initial render for investment tab content
function renderInvestTab() {
    renderInvestProfitChart();
    renderTopStocksTable(false); // initial render without flashing animation
}

// Render 2026 Monthly Profit/Loss Chart (Chart.js Line & Bar hybrid)
function renderInvestProfitChart() {
    const ctx = document.getElementById('investProfitChart').getContext('2d');
    if (!ctx) return;

    const labels = state.monthlyProfitData.map(d => d.month);
    const dataValues = state.monthlyProfitData.map(d => d.profit);

    // Sum profits to update badge
    const totalProfit = dataValues.reduce((a, b) => a + b, 0);
    // Simple mock portfolio yield based on total assets
    const yieldRate = state.totalAssets > 0 ? (totalProfit / state.totalAssets) * 100 : 8.5;
    const sign = totalProfit >= 0 ? '+' : '';
    
    document.getElementById('invest-total-profit-badge').textContent = `누적 손익: ${sign}${totalProfit.toLocaleString()}원 (${sign}${yieldRate.toFixed(1)}%)`;

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textThemeColor = isDark ? '#9fa6b2' : '#5c626d';
    const gridThemeColor = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';

    if (investChart) {
        investChart.destroy();
    }

    // Color gradient for the chart fill
    const profitGradient = ctx.createLinearGradient(0, 0, 0, 300);
    profitGradient.addColorStop(0, 'rgba(180, 207, 196, 0.4)');
    profitGradient.addColorStop(1, 'rgba(180, 207, 196, 0.0)');

    investChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: '월별 투자 손익 (원)',
                data: dataValues,
                borderColor: '#8ba89a', // Sage Green
                borderWidth: 3,
                backgroundColor: profitGradient,
                fill: true,
                tension: 0.35,
                pointBackgroundColor: '#8ba89a',
                pointBorderColor: isDark ? '#212130' : '#fff',
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: textThemeColor,
                        font: { family: 'Noto Sans KR, sans-serif', size: 12, weight: '600' }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const val = context.raw;
                            const prefix = val >= 0 ? '+' : '';
                            return `손익: ${prefix}${val.toLocaleString()}원`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { color: gridThemeColor },
                    ticks: { color: textThemeColor, font: { family: 'Noto Sans KR, sans-serif' } }
                },
                y: {
                    grid: { color: gridThemeColor },
                    ticks: {
                        color: textThemeColor,
                        font: { family: 'Outfit, sans-serif' },
                        callback: function(value) {
                            if (value >= 10000 || value <= -10000) {
                                return (value / 10000) + '만';
                            }
                            return value;
                        }
                    }
                }
            }
        }
    });
}

// Render Popular Top 10 Stocks Table
function renderTopStocksTable(enableFlash = false) {
    const tableBody = document.getElementById('top-stocks-table-body');
    if (!tableBody) return;

    // Save previous HTML to check if price changed
    const previousContent = {};
    if (enableFlash) {
        tableBody.querySelectorAll('tr').forEach(row => {
            const code = row.dataset.code;
            const priceText = row.querySelector('.stock-price-cell').textContent;
            previousContent[code] = priceText;
        });
    }

    tableBody.innerHTML = '';

    state.topStocks.forEach(stock => {
        const tr = document.createElement('tr');
        tr.dataset.code = stock.code;

        const isUp = stock.change >= 0;
        const trendClass = isUp ? 'up' : 'down';
        const trendSign = isUp ? '+' : '';
        const trendIcon = isUp ? '▲' : '▼';

        const formattedPrice = stock.isUS ? `$${stock.price.toFixed(2)}` : `${stock.price.toLocaleString()}원`;
        const formattedChange = `${trendIcon} ${trendSign}${stock.change.toFixed(2)}%`;

        tr.innerHTML = `
            <td class="stock-rank">${stock.rank}</td>
            <td class="stock-name-cell">${stock.name}</td>
            <td class="stock-code-cell">${stock.code}</td>
            <td class="stock-price-cell" style="text-align: right; font-weight: 700;">${formattedPrice}</td>
            <td class="${trendClass}" style="text-align: right; font-weight: 700;">${formattedChange}</td>
            <td style="text-align: right; color: var(--text-muted); font-size: 0.85rem;">${stock.volume}</td>
        `;

        tableBody.appendChild(tr);

        // Flash animation trigger if price changed
        if (enableFlash && previousContent[stock.code] && previousContent[stock.code] !== formattedPrice) {
            const cell = tr.querySelector('.stock-price-cell');
            const flashClass = stock.flashType === 'up' ? 'stock-flash-up' : 'stock-flash-down';
            cell.classList.add(flashClass);
            
            // Remove class after animation ends
            setTimeout(() => {
                cell.classList.remove(flashClass);
            }, 800);
        }
    });
}
