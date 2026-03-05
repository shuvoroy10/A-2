What is JSX, and why is it used?
Ans: JSX is combination of Java Script and Html . It use in React to make full website part by part is called component for smooth performance, Also easy to add something dynamically to UI.

What is the difference between State and Props?
Ans: State is like a memory of component where we store data and we can change it , But Props is used to send value parent to child component and it can't be change, read-only.

What is the useState hook, and how does it work?
Ans: useState is React Hook , There are 2 things available (a).Current state : Which is store data for use to showing UI or for another logic (b).Setter function: used to update the current state.  

How can you share state between components in React?
Ans: I can share state between component using props but it work if the state declar in parent component

How is event handling done in React?
Ans: In react event declar CamalCase and second bracket ex: <button onClick={hanndleClick}> and if we want to sent parameter we have to declar in a wraper function <button onClick={() => hanndleClick(5)}>