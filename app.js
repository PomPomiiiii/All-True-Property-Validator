function truthCheck(collection, pre) {
  // Check if every object has a truthy value for the property
  return collection.every(obj => obj[pre]);
}

// Example tests
console.log(
  truthCheck(
    [
      { name: "Quincy", role: "Founder", isBot: false },
      { name: "Naomi", role: "", isBot: false },
      { name: "Camperbot", role: "Bot", isBot: true }
    ],
    "name"
  )
); // true

console.log(
  truthCheck(
    [
      { name: "Quincy", role: "Founder", isBot: false },
      { name: "Naomi", role: "", isBot: false },
      { name: "Camperbot", role: "Bot", isBot: true }
    ],
    "role"
  )
); // false