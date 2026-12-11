let testBirthday = {
    index: 1,
    name: "Bob",
    date: "2009-03-14",
    time: "07:30"
}

function getBirthdayStatus(birthday, now) {

    
    return { msLeft, isToday }
}

getBirthdayStatus(testBirthday, )

function formatCountdown(ms) {

    let totalSeconds = Math.floor(ms / 1000);
    let totalMinutes = Math.floor(totalSeconds / 60);
    let totalHours = Math.floor(totalMinutes / 60);

    
    let seconds = totalSeconds % 60;
    let minutes = totalMinutes % 60;
    let hours = totalHours % 24;
    let days = Math.floor(totalHours / 24);

    return `${days}d ${hours}h ${minutes}m ${seconds}s`;

}


export default { getBirthdayStatus, formatCountdown }