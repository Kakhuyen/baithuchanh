function lasoHoanHao(n) {
  if (n <= 0) return false;

  let tong = 0;
  for (let i = 1; i <= n / 2; i++) {
    if (n % i === 0) {
      tong += i;
    }
  }

  if (tong === n) {
    return true;
  } else {
    return false;
  }
}

let so = parseInt(prompt("Nhập một số nguyên dương:"));
if (isNaN(so) || so <= 0) {
  console.log("Vui lòng nhập số nguyên dương hợp lệ!");
} else {
  console.log(lasoHoanHao(so));
}
