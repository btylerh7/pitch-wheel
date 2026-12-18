const radius = 40;
const circumference = 2 * Math.PI * radius;

/**
 * Given a percentage value (ex. 45%), subtracts that
 * percentage of the circle's circumference (returns 55%)
 * @example if circumference is 50, percent is 20, returns
 * 40, aka (50 - (50 * 2/100))
 */
export const percentOffset = (percent: number) => {
    const percentVal = circumference * (percent / 100);
    return circumference - percentVal;
};

export const initCircle = (percent: number) => {
    const input = document.getElementById('input');
    input!.style.strokeDasharray = circumference.toString();
    input!.style.strokeDashoffset = percentOffset(percent).toString();
};

export const getPercentAlongCircle = (
    clientX: number,
    clientY: number,
    cx: number,
    cy: number,
): number => {
    // atan takes the coordinates of a point on the circle.
    // Here we take the x and y value of the clicked point, and we convert
    // it to the distance from the center of the circle's coords.
    const dx = clientX - cx;
    const dy = clientY - cy;

    // calculate the angle of the piece of the circle in radians
    let angle = Math.atan2(dx, -dy);

    // atan2 returns -pi to pi, so adding 2pi puts it at the same point on the circle but a positive number!
    if (angle < 0) angle += 2 * Math.PI;

    // a circle's angle is 2pi radians, so dividing angle/full circle gives us the percentage
    // of the angle along the length of the circle. This can be used with the percent function!
    const percent = (angle / (2 * Math.PI)) * 100;
    return percent;
};
