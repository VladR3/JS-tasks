import {Event} from './Event.js';
import {Calendar} from './Calendar.js';

const calendar = new Calendar();
const currentYear = new Date().getFullYear();
const currentMonth = new Date().getMonth();

let selectedDate = 0;

const calendarObj = document.querySelector('#calendar');

calendarObj.innerHTML = generateCalendarHTML(currentYear, currentMonth);

calendarObj.addEventListener('click', (e) => {
    if (e.target.classList.contains('day')){
        const dayEl = e.target;
        selectDate(dayEl);
    }
});

document.querySelector('#add-event').addEventListener('click', () => {
    if (selectedDate) {
        const text = document.querySelector('#event-input').value.trim();
        if (text) {
            const event = new Event(text);
            calendar.addEvent(event, selectedDate);
            document.querySelector('#event-input').value = '';
            showEvents(calendar.getEvents(selectedDate));
        }
    }
});



function selectDate(day) {
    document.querySelectorAll('.day').forEach((item) => {
        item.classList.remove('active');
    });
    day.classList.add('active');
    selectedDate = day.dataset.date;

    const events = calendar.getEvents(selectedDate);
    showEvents(events);
    document.querySelector('#selected-date').textContent = `Selected: ${selectedDate}`;
}

function showEvents(events) {
    const list = document.querySelector('#events-list');
    list.innerHTML = '';

    events.forEach((event, index) => {
        const li = document.createElement('li');
        li.textContent = event.text;

        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'X';
        removeBtn.classList.add('del-btn');
        removeBtn.addEventListener('click', () => {
            calendar.removeEvent(selectedDate, index);
            showEvents(calendar.getEvents(selectedDate));
        });

        li.appendChild(removeBtn);
        list.appendChild(li);
    });
}


function generateCalendarHTML(year, month) {
    const firstDayJS = new Date(year, month, 1).getDay(); // 0=Sun, 1=Mon...
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const firstDay = (firstDayJS + 6) % 7;

    const weekDays = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

    let html = '<table class="calendar">';

    html += '<thead><tr>';
    for (let wd of weekDays) {
        html += `<th>${wd}</th>`;
    }
    html += '</tr></thead>';

    html += '<tbody>';

    let day = 1;

    for (let row = 0; row < 6; row++) {
        html += '<tr>';
        for (let col = 0; col < 7; col++) {
            if ((row === 0 && col < firstDay) || day > daysInMonth) {
                html += '<td class="empty"></td>';
            } else {
                html += `<td class="day" data-date="${year}-${month + 1}-${day}">${day}</td>`;
                day++;
            }
        }
        html += '</tr>';
    }

    html += '</tbody></table>';

    return html;
}
