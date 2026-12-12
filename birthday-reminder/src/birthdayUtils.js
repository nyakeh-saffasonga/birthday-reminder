let testBirthday = {
    index: 1,
    name: "Bob",
    date: "2009-03-14",
    time: "07:30"
}

export function getBirthdayStatus(birthday, now) {
    const parts = birthday.date.split('-');
    const month = Number(parts[1]);
    const day = Number(parts[2]);

    const timeParts = birthday.time.split(':');
    const hours = Number(timeParts[0]);
    const minutes = Number(timeParts[1]);

    const currentYear = new Date(now).getFullYear();
    const oneDay = 24 * 60 * 60 * 1000;

    const thisYear = new Date(currentYear, month - 1, day, hours, minutes).getTime();

    if (now - thisYear >= 0 && now - thisYear < oneDay) {
        return { msLeft: 0, isToday: true };
    }

    const lastYear = new Date(currentYear - 1, month - 1, day, hours, minutes).getTime();

    if (now - lastYear >= 0 && now - lastYear < oneDay) {
        return { msLeft: 0, isToday: true };
    }

    let nextBirthday = thisYear;
    if (thisYear <= now) {
        nextBirthday = new Date(currentYear + 1, month - 1, day, hours, minutes).getTime();
    }

    return {
        msLeft: nextBirthday - now,
        isToday: false,
    };
}

export function formatCountdown(ms) {
    let totalSeconds = Math.floor(ms / 1000);
    if (totalSeconds < 0) {
        totalSeconds = 0;
    }

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    let secondsText = seconds;
    if (seconds < 10) {
        secondsText = '0' + seconds;
    }

    return days + 'd ' + hours + 'h ' + minutes + 'm ' + secondsText + 's';
}
