let n;
do {
  n = parseInt(prompt("Nhập số phần tử mảng :"));
  if (isNaN(n) || n <= 0) {
    alert("Vui lòng nhập số nguyên dương!");
  } else if (n > 50) {
    alert("Số phần tử không được vượt quá 50. Nhập lại!");
  }
} while (isNaN(n) || n <= 0 || n > 50);

let dayso = [];
for (let i = 0; i < n; i++) {
  let ptu = parseInt(prompt(`Nhập phần tử thứ ${i + 1}:`));
  dayso.push(ptu);
}

console.log("Mảng vừa nhập:", dayso);
let tong = 0;
let dem = 0;
for (let i = 0; i < n; i++) {
  if (dayso[i] % 3 === 0) {
    tong += dayso[i];
    dem++;
  }
}
if (dem > 0) {
  console.log("Trung bình cộng các số chia hết cho 3 là:", tong / dem);
} else {
  console.log("Không có số nào chia hết cho 3 trong mảng.");
}
