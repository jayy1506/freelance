import availabilityData from '../../content/availability.json';
import { sound } from '../utils/sound.js';

export class DateChecker {
  constructor(container) {
    this.container = container;
    this.bookedDates = new Set(availabilityData.bookedDates || []);
    this.init();
  }

  init() {
    this.render();
    this.bindEvents();
  }

  render() {
    const today = new Date();
    // Default pick 30 days from now
    const defaultDate = new Date();
    defaultDate.setDate(today.getDate() + 30);
    const minDateStr = today.toISOString().split('T')[0];
    const defaultDateStr = defaultDate.toISOString().split('T')[0];

    this.container.innerHTML = `
      <div class="date-checker-card">
        <div class="date-checker-header">
          <span class="section-badge">Live Calendar</span>
          <h3 class="date-checker-title">Check Your Wedding Date Availability</h3>
          <p class="date-checker-desc">
            We photograph only 25 hand-picked celebrations each year to ensure uncompromising cinematic artistry. Check if Gaurav Dhage is free for your auspicious date:
          </p>
        </div>

        <div class="date-checker-form">
          <div class="date-input-wrap">
            <label for="checkerDateInput" class="date-checker-label">Select Celebration Date</label>
            <input 
              type="date" 
              id="checkerDateInput" 
              class="form-input date-picker-input" 
              min="${minDateStr}" 
              value="${defaultDateStr}"
            />
          </div>
          <button id="checkDateBtn" class="btn-primary checker-submit-btn">
            <span>Check Availability</span>
          </button>
        </div>

        <div id="dateCheckerResult" class="date-checker-result" aria-live="polite"></div>
      </div>
    `;
  }

  bindEvents() {
    const checkBtn = this.container.querySelector('#checkDateBtn');
    const input = this.container.querySelector('#checkerDateInput');

    const runCheck = () => {
      sound.playShutterClick();
      const selected = input.value;
      if (!selected) return;
      this.evaluateDate(selected);
    };

    checkBtn.addEventListener('click', runCheck);
    input.addEventListener('change', runCheck);

    // Initial evaluation
    if (input.value) {
      this.evaluateDate(input.value);
    }
  }

  evaluateDate(dateStr) {
    const resultEl = this.container.querySelector('#dateCheckerResult');
    if (!resultEl) return;

    const isBooked = this.bookedDates.has(dateStr);
    const formattedDate = new Date(dateStr + 'T00:00:00').toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    if (isBooked) {
      // Find nearby available weekend alternatives
      const alternatives = this.findNearbyAvailableDates(dateStr);

      resultEl.innerHTML = `
        <div class="date-status-box booked">
          <div class="date-status-badge booked-badge">⚠️ Reserved</div>
          <h4 class="date-status-heading">Date Already Booked: ${formattedDate}</h4>
          <p class="date-status-msg">
            Our team is already committed to another royal wedding on this date. We recommend checking these nearby available auspicious dates:
          </p>
          <div class="alternative-dates-list">
            ${alternatives.map(alt => `
              <button class="alt-date-chip" data-date="${alt.dateStr}">
                📅 ${alt.display} (Available)
              </button>
            `).join('')}
          </div>
        </div>
      `;

      resultEl.querySelectorAll('.alt-date-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          const newDate = chip.getAttribute('data-date');
          const input = this.container.querySelector('#checkerDateInput');
          if (input) {
            input.value = newDate;
            this.evaluateDate(newDate);
          }
        });
      });
    } else {
      resultEl.innerHTML = `
        <div class="date-status-box available">
          <div class="date-status-badge available-badge">✨ Date Available</div>
          <h4 class="date-status-heading">Gaurav Dhage is Open on ${formattedDate}</h4>
          <p class="date-status-msg">
            This date is currently open for bespoke booking. Dates in high wedding season fill up quickly.
          </p>
          <button class="btn-primary lock-date-btn" data-date="${dateStr}">
            <span>Lock In This Date — Fill Enquiry Form →</span>
          </button>
        </div>
      `;

      resultEl.querySelector('.lock-date-btn')?.addEventListener('click', () => {
        sound.playShutterClick();
        const eventDateInput = document.getElementById('eventDate');
        const contactSection = document.getElementById('contact');
        if (eventDateInput) {
          eventDateInput.value = dateStr;
        }
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
          document.getElementById('coupleNames')?.focus();
        }
      });
    }
  }

  findNearbyAvailableDates(dateStr) {
    const center = new Date(dateStr + 'T00:00:00');
    const alts = [];
    let offset = 1;

    while (alts.length < 3 && offset <= 45) {
      // Check forward and backward days
      for (const sign of [1, -1]) {
        const d = new Date(center);
        d.setDate(center.getDate() + offset * sign);

        // Check if date is in future and is a Friday, Saturday, or Sunday
        const dayOfWeek = d.getDay();
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 5 || dayOfWeek === 6;
        const dStr = d.toISOString().split('T')[0];

        if (d > new Date() && isWeekend && !this.bookedDates.has(dStr)) {
          if (!alts.some(a => a.dateStr === dStr)) {
            alts.push({
              dateStr: dStr,
              display: d.toLocaleDateString('en-IN', {
                month: 'short',
                day: 'numeric',
                weekday: 'short'
              })
            });
            if (alts.length >= 3) break;
          }
        }
      }
      offset++;
    }

    return alts;
  }
}
