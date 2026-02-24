1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
ans : 
getElementById: Retrieves a single element with a specific id.
getElementsByClassName: Retrieves multiple elements with a specific class name.
querySelector: Returns the first matching element using a CSS selector.
querySelectorAll: Returns all matching elements using a CSS selector.

2. How do you create and insert a new element into the DOM?
ans :
DOM - Creating a new element, adding content to it, inserting it into the DOM.

3. What is Event Bubbling? And how does it work?
ans :
Events propagate from bottom to top.
<div id="parent">
  <button id="child">Click Me</button>
</div>

4. What is Event Delegation in JavaScript? Why is it useful?
ans :
Even if an event occurs in the Child, the Parent handles it.
<ul id="list">
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
</ul>

5. What is the difference between preventDefault() and stopPropagation() methods?
ans : 
preventDefault() and stopPropagation() — both work with events, but they work differently.