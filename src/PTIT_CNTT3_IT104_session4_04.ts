/*Tạo một hàm nhận vào một tham số là một biến có kiểu dữ liệu là string hoặc number
Viết hàm xử lý giá trị theo từng kiểu dữ liệu sau:
Nếu đối số là một string : Đếm số lượng từ trong đó 
Ví dụ : handleUnionType(“demo123”) => output : 7 ký tự
Nếu đối số là một number:  Kiểm tra số đó là số chẵn hay lẻ và in ra màn hình console.log
 Ví dụ : handleUnionType(10) => output : “Đây là số chẵn” */

let inputValue: string | number = 7;

function handleUnionType(inputValue: string | number) {
  
  if (typeof inputValue === "string") {
    console.log(`${inputValue.length} ky tu`);
  }
  if(typeof inputValue === "number"){
    console.log(inputValue % 2 ===0 ? "Đây là số chẵn" : "Đây là số le");
  }
}
handleUnionType(inputValue);