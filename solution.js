function solution(D) {
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    let result = { "Mon": 0, "Tue": 0, "Wed": 0, "Thu": 0, "Fri": 0, "Sat": 0, "Sun": 0 };

    // Step 1: Aggregate values by weekday
    for (let dateStr in D) {
        let date = new Date(dateStr);
        let dayName = dayNames[date.getUTCDay()];
        result[dayName] += D[dateStr];
    }

    // Step 2: Handle missing days (replace 0 with mean of prev + next)
    let keys = Object.keys(result);

    for (let i = 0; i < keys.length; i++) {
        if (result[keys[i]] === 0) {
            let prevIndex = (i - 1 + keys.length) % keys.length;
            let nextIndex = (i + 1) % keys.length;

            // Find nearest non-zero prev
            while (result[keys[prevIndex]] === 0) {
                prevIndex = (prevIndex - 1 + keys.length) % keys.length;
            }

            // Find nearest non-zero next
            while (result[keys[nextIndex]] === 0) {
                nextIndex = (nextIndex + 1) % keys.length;
            }

            result[keys[i]] = Math.floor((result[keys[prevIndex]] + result[keys[nextIndex]]) / 2);
        }
    }

    return result;
}

module.exports = solution;
