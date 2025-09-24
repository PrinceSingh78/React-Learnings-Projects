import React from 'react'
import ShowData from './ShowData'

function MyData() {
  const qaList = [
    { id: 1, question: "What is JavaScript?", answer: "JavaScript is a programming language used to build dynamic web applications." },
    { id: 2, question: "What is React?", answer: "React is a JavaScript library for building user interfaces." },
    { id: 3, question: "What is the use of Node.js?", answer: "Node.js allows running JavaScript on the server side." },
    { id: 4, question: "What is Tailwind CSS?", answer: "Tailwind CSS is a utility-first CSS framework for styling web applications." },
    { id: 5, question: "What is an API?", answer: "API stands for Application Programming Interface, a way for software to communicate." },
    { id: 6, question: "What is JWT?", answer: "JWT (JSON Web Token) is a secure way to transmit information between parties." },
    { id: 7, question: "What is MongoDB?", answer: "MongoDB is a NoSQL database that stores data in JSON-like documents." },
    { id: 8, question: "What is the difference between var, let, and const?", answer: "var has function scope, let and const have block scope. const cannot be reassigned." },
    { id: 9, question: "What is useState in React?", answer: "useState is a React Hook for managing state in functional components." },
    { id: 10, question: "What is async/await?", answer: "async/await is syntax to handle asynchronous operations in a cleaner way than promises." }
  ];

  return (
    <div className="max-w-2xl mx-auto mt-10 space-y-4">
      <h1 className="text-3xl font-bold text-center mb-6">FAQ Section</h1>
      {qaList.map((item) => (
        <ShowData key={item.id} mydata={item} />
      ))}
    </div>
  )
}

export default MyData
