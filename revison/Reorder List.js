function reorderList(head) {
    if (!head || !head.next) return

    let slow = head
    let fast = head

    while (fast && fast.next) {
        slow = slow.next
        fast = fast.next.next
    }

    let prev = null
    curr = slow.next

    slow.next = null

    while (curr) {
        let nextTemp = curr.next;
        curr.next = prev
        prev = curr
        curr = nextTemp
    }
    let first = head
    let second = prev

    while (second) {
        let t1 = first.next, t2 = second.next

        first.next = second
        second.next = t1
        first = t1
        second = t2
    }

}   