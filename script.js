const scores = [95,82,67,58,74,88,91,45,100,79,69,84,90,60,55,76,87,92,33,100];

const gradeCounts = {
    A: 0,
    B: 0,
    C: 0,
    D: 0,
    E: 0,
    F: 0
};

function getGrade(score) {
    if(score >= 90){
        return 'A';
    } else if (score >= 80){
        return 'B';
    } else if (score >= 70){
        return 'C';
    } else if (score >= 60){
        return 'D';
     }else if(score >=50){
        return 'E';
     }else {
        return 'F';
    }
}


for (let i = 0; i < scores.length; i++) {
    const grade = getGrade(scores[i]);
    gradeCounts[grade]++;
}
let result = "";
result += `A= (90-100) <br>`;
result += `B= (80-89) <br>`;
result += `C= (70-79) <br>`;
result += `D= (60-69) <br>`;
result += `E= (50-59) <br>`;
result += `F= (less than  50)`;

let gradeSummary = "Grade Summary: <br>";
gradeSummary += `A- ${gradeCounts.A} students <br>`;
gradeSummary += `B- ${gradeCounts.B} students <br>`;
gradeSummary += `C- ${gradeCounts.C} students <br>`;
gradeSummary += `D- ${gradeCounts.D} students <br>`;
gradeSummary += `E- ${gradeCounts.E} students <br>`;
gradeSummary += `F-${gradeCounts.F} students`;

document.getElementById("grade-summary").innerHTML = gradeSummary;
document.getElementById("result").innerHTML = result;