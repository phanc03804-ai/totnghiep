// ảnh trong media/photos/<nhóm>/ – tạo tự động từ thư mục ảnh của Cường (đã làm sáng vùng tối; bản nhỏ cho poster chặng 3 ở media/photos-sm/)
// [tệp, p = ảnh dọc | l = ảnh ngang, cờ: c = ảnh cá nhân (chiếu sau ảnh tập thể), d = trùng ảnh khác (không chiếu), z = có thầy hói (chiếu cuối)]
// chang3: ảnh để ngoài các mục của chặng 3, chỉ chạy trong montage thư cảm ơn
export default {
  'doan': [["01.jpg", "p", "c"], ["02.jpg", "l"], ["03.jpg", "l"], ["04.jpg", "l"], ["05.jpg", "l"], ["06.jpg", "l"], ["07.jpg", "p", "c"], ["08.jpg", "p", "c"], ["09.jpg", "l"], ["10.jpg", "p", "c"], ["11.jpg", "l", "c"], ["12.jpg", "l"], ["13.jpg", "l"], ["14.jpg", "l"], ["15.jpg", "l"], ["16.jpg", "l"], ["17.jpg", "l"], ["18.jpg", "l"]],
  'ban-dau': [["01.jpg", "l"], ["02.jpg", "l"], ["03.jpg", "l", "d"], ["04.jpg", "p"], ["05.jpg", "l"], ["06.jpg", "l"], ["07.jpg", "l"], ["08.jpg", "l"], ["09.jpg", "p", "z"], ["10.jpg", "p"]],
  'thanh-tich': [["01.jpg", "l"], ["02.jpg", "l"], ["03.jpg", "l", "c"], ["04.jpg", "l"], ["05.jpg", "l", "d"], ["06.jpg", "p"]],
  'cong-viec': [["01.jpg", "p"], ["02.jpg", "l"], ["03.jpg", "p", "c"], ["04.jpg", "p", "c"], ["05.jpg", "p"], ["06.jpg", "l"], ["07.jpg", "p", "c"], ["08.jpg", "p"], ["09.jpg", "l", "c"], ["10.jpg", "p", "c"], ["11.jpg", "p", "c"], ["12.jpg", "l"], ["13.jpg", "p"], ["14.jpg", "p"]],
  'gia-dinh': [["01.jpg", "l"], ["02.jpg", "l"]],
  'thay-co': [["01.jpg", "p"], ["02.jpg", "p"], ["03.jpg", "p"], ["04.jpg", "p"], ["05.jpg", "p"], ["06.jpg", "p"], ["07.jpg", "p"], ["08.jpg", "l"], ["09.jpg", "p"], ["10.jpg", "l"], ["11.jpg", "l"], ["12.jpg", "p", "z"]],
  'ban-be': [["01.jpg", "l"], ["02.jpg", "p"], ["03.jpg", "l"], ["04.jpg", "l"], ["05.jpg", "p"], ["06.jpg", "l"], ["07.jpg", "l"], ["08.jpg", "l"], ["09.jpg", "l"], ["10.jpg", "l"], ["11.jpg", "p", "z"]],
  'chang3': [],
};
