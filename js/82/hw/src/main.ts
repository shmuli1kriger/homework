import './style.css'

interface ClassDetails {
  subject: string,
  classroom?: number,
  teacher: string
}

class Student {
  constructor(public firstName: string, public lastName: string, public marks: number[], public classDetails: ClassDetails) { }
}

function average(numbers: number[]) {
  let sum = 0;
  numbers.forEach(n => {
    sum += n;
  });
  return sum / numbers.length;
}
function displayMarks(student: Student) {
  const avg = Number(average(student.marks).toFixed(2));
  console.log(`${student.firstName} ${student.lastName} in ${student.classDetails.teacher}'s class has an average of ${avg} in ${student.classDetails.subject}. \n The marks are: ${student.marks.join(',')}`);
}

const charliesMarks = [92, 86, 89, 78, 94, 96, 92, 80];
const mathClass1 = {
  subject: 'math',
  classroom: 206,
  teacher: 'Snoopy'
};
const charlie = new Student('Charlie', 'Brown', charliesMarks, mathClass1);
displayMarks(charlie);