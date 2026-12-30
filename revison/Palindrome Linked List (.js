function isPalindrome(head) {
    if (!head || !head.next) return true;


    let slow = head;
    let fast = head;
    while (fast.next && fast.next.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    let prev = null
    let curr = slow.next

    while (curr) {
        let nextTemp = curr.next
        curr.next = prev
        prev = curr
        curr = nextTemp
    }

    slow.next = null

    let first = head
    let second = prev

    while (second) {
        if (first.val !== second.val) return false;
        first = first.next;
        second = second.next;
    }
    return true

}