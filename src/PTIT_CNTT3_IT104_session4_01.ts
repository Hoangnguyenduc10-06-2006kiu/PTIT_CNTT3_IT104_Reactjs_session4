let listStudent: string[]=["duc","hoang","nguyen","alice","nata"]

function consoleList(listStudent: string[]) {
    for (const student of listStudent) {
        console.log(student)
    }
}
consoleList(listStudent);