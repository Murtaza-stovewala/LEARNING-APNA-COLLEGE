for (let index = 0; index < 5; index++) {
    let marks = prompt("enter marks");
    let grade = "";
    if (marks>=90 && marks <100) {
        grade = "A"
    }
    else if (marks>=70 && marks <90) {
        grade = "B"
    }
    else if (marks>=60 && marks <70) {
        grade = "C"
    }
    else if (marks>=50 && marks <60) {
        grade = "D"
    }
    else if (marks>=0 && marks <50) {
        grade = "F"
    };
    console.log("your marks =",marks,"& grade =",grade);
    
}

