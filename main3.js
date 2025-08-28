let Name = "Ahmed";
let GPA = 3.77;

function yourResult() {
  if (GPA >= 3) {
    return `hello ${Name} your GPA is ${GPA} [passed]`;
  } else {
    return `hello ${Name} your GPA is ${GPA} [failed]`;
  }
}
console.log(yourResult());
