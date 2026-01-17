export class Calendar {
    constructor() {
        this.loadEventsData();
    }

    addEvent(event, date) {
        if (!this.events[date]){
            this.events[date] = [];
        }

        this.events[date].push(event);
        this.saveEventsData();
    }

    removeEvent(date, index) {
        if (this.events[date]) {
            this.events[date].splice(index, 1);

            if (this.events[date].length === 0) {
                delete this.events[date];
            }

            this.saveEventsData();
        }
    }


    getEvents(date){
        return this.events[date] || [];
    }

    saveEventsData() {
        localStorage.setItem('calendarEvents', JSON.stringify(this.events));
    }

    loadEventsData() {
        this.events = JSON.parse(localStorage.getItem('calendarEvents')) || {};
    }

}