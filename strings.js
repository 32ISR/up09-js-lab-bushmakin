let sentence = "  javascript — это просто!  "
let trimd = sentence.trim()
let upper = trimd[0].toUpperCase() + trimd.slice(1)
console.log(upper)
let fullName = "Иванов Иван"
let group = "ИСР-21"
let grade = 4.75
let studentinf = `Студент ${fullName}, группа ${group}, средний балл: ${grade}`
console.log(studentinf)
let datestr = "2025-03-15"
let [year, month, day] = datestr.split("-")
let formatdate = `${day}.${month}.${year}`
console.log(formatdate)
let role = "Node.js разработчик"
console.log(role.startsWith("Node"))
console.log(role.endsWith("разработчик"))
let accountnum = 42
let formatnum = String(accountnum).padStart(8, "0")
console.log(formatnum)

