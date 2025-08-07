/*Tạo hai kiểu dữ liệu riêng biệt sau bằng type hoặc interface:
Đối tượng Person : có name , age
Đối tượng Employee : có  employeeId , department
Sử dụng Intersection Type để tạo kiểu StaffMember bao gồm đầy đủ cả Person và Employee.
Viết một hàm printStaffInfo(staff: StaffMember): void in ra thông tin chi tiết như sau:

Nhân viên: Nguyễn Văn A (28 tuổi) , Mã nhân viên: EMP001 - Phòng: Kế toán */
var user = {
    name: "Nguyễn Văn A ",
    age: 28,
    employeeId: "EMP001",
    department: "Kế toán",
};
var printStaffInfo = function (e) {
    return console.log("Nh\u00E2n vi\u00EAn: ".concat(e.name, " (").concat(e.age, ") , M\u00E3 nh\u00E2n vi\u00EAn: ").concat(e.employeeId, " - Ph\u00F2ng: ").concat(e.department));
};
printStaffInfo(user);
