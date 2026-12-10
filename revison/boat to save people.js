function savePeople(people, limit) {
    people.sort((a, b) => a - b)
    let n = people.length
    let left = 0
    let boats = 0
    let right = n - 1

    while (left <= right) {
        if (people[left] + people[right] <= limit) {
            left++
            right--
            boats++
        }
        else {
            boats++
            right--
        }
    }
    return boats
}
console.log(savePeople([1, 2], 3))