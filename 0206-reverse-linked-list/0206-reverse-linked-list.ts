/**
 * Definition for singly-linked list.
 * class ListNode {
 *     val: number
 *     next: ListNode | null
 *     constructor(val?: number, next?: ListNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.next = (next===undefined ? null : next)
 *     }
 * }
 */

function reverseList(head: ListNode | null): ListNode | null {
    let prev = null, tmp;
    while(head?.next != null) {
        tmp = head.next;
        head.next = prev;
        prev = head;
        head = tmp;
    }
    if(head && prev)
        head.next = prev;
    return head;
};