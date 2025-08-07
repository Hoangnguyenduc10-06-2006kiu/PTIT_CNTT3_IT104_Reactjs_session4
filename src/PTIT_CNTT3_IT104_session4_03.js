var userName = {
    name: "duc",
    age: 19,
    email: "ducgay233@gmail.com",
};
var arrow = function (e) {
    return console.log("toi ten la ".concat(e.name, ", toi ").concat(e.age, " tuoi va email cua toi la ").concat(e.email));
};
arrow(userName);
var element = { name: "alice", age: 99, email: "alice@gmail.com" };
var arrow2 = function (element) {
    return console.log("toi ten la ".concat(element.name, ", toi ").concat(element.age, " tuoi va email cua toi la ").concat(element.email));
};
arrow2(element);
