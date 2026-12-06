export function padUniqueSignNumber(uniqueNumber: string) {
    return "#" + (uniqueNumber + "").padStart(4, "0");
}