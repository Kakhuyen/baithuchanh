function laNamNhuan(nam) {
  return (nam % 4 === 0 && nam % 100 !== 0) || nam % 400 === 0;
}
function soNgayTrongThang(thang, nam) {
  if (thang === 2) {
    if (laNamNhuan(nam)) {
      return 29;
    } else {
      return 28;
    }
  } else if (thang === 4 || thang === 6 || thang === 9 || thang === 11) {
    return 30;
  } else {
    return 31;
  }
}

let thang = parseInt(prompt("Nhập tháng: "));
let nam = parseInt(prompt("Nhập năm: "));
let ngay = soNgayTrongThang(thang, nam);

console.log("Tháng " + thang + " năm " + nam + " có " + ngay + " ngày.");
