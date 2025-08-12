// middleware/workingHours.js
module.exports = function (req, res, next) {
    const now = new Date();
    const day = now.getDay(); // Sunday = 0, Monday = 1, ..., Saturday = 6
    const hour = now.getHours();

    const isWeekday = day >= 1 && day <= 5;
    const isWorkingHour = hour >= 9 && hour < 17;

    if (isWeekday && isWorkingHour) {
        next();
    } else {
        res.send('<h1>Sorry! Our web app is only available during working hours: Monday to Friday, 9 to 17.</h1>');
    }
};
