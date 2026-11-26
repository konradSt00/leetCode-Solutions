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

function getIntersectionNode(headA: ListNode | null, headB: ListNode | null): ListNode | null {
    let A = headA, B = headB;
    while(headA !== headB) {
        if(headA.next == null) {
            if(B == null) return null;
            headA = B;
            B = null;
        }
        else headA = headA.next;
        if(headB.next == null) headB = A;
        else headB = headB.next;
    }
    return headA;
};