// ảnh trong media/photos/<nhóm>/ – tạo tự động từ thư mục ảnh của Cường (bản nhỏ cho poster chặng 3 ở media/photos-sm/)
// [tệp, p = ảnh dọc | l = ảnh ngang, cờ: c = ảnh cá nhân (chiếu sau ảnh tập thể), d = trùng ảnh khác (không chiếu lại trong montage)]
// chang3: 2 ảnh để ngoài các mục của chặng 3, chỉ chạy trong montage thư cảm ơn. doan/15 bỏ vì trùng bạn bè chặng 3
export default {
  'doan': [["01.jpg", "p", "c"], ["02.jpg", "l"], ["03.jpg", "l"], ["04.jpg", "l"], ["05.jpg", "l"], ["06.jpg", "l"], ["07.jpg", "p", "c"], ["08.jpg", "l", "c"], ["09.jpg", "l", "c"], ["10.jpg", "l", "c"], ["11.jpg", "p", "c"], ["12.jpg", "l", "c"], ["13.jpg", "l"], ["14.jpg", "l"], ["16.jpg", "l"], ["17.jpg", "l"], ["18.jpg", "p", "c"], ["19.jpg", "l"], ["20.jpg", "l"], ["21.jpg", "l"], ["22.jpg", "l"], ["23.jpg", "l"], ["24.jpg", "l"], ["25.jpg", "l"], ["26.jpg", "p"]],
  'ban-dau': [["01.jpg", "l"], ["02.jpg", "l"], ["03.jpg", "l", "d"], ["04.jpg", "p"], ["05.jpg", "l"], ["06.jpg", "l"], ["07.jpg", "l"], ["08.jpg", "l"], ["09.jpg", "l"], ["10.jpg", "p"], ["11.jpg", "l"], ["12.jpg", "p"], ["13.jpg", "l"], ["14.jpg", "p"]],
  'thanh-tich': [["01.jpg", "l"], ["02.jpg", "l"], ["03.jpg", "l", "c"], ["04.jpg", "l"], ["05.jpg", "l"], ["06.jpg", "p"]],
  'cong-viec': [["01.jpg", "p"], ["02.jpg", "l"], ["03.jpg", "p", "c"], ["04.jpg", "l", "c"], ["05.jpg", "p"], ["06.jpg", "l"], ["07.jpg", "p", "cd"], ["08.jpg", "p"], ["09.jpg", "l", "c"], ["10.jpg", "l", "c"], ["11.jpg", "l", "c"], ["12.jpg", "l", "c"], ["13.jpg", "p"], ["14.jpg", "p", "c"], ["15.jpg", "p", "c"]],
  'gia-dinh': [["01.jpg", "l"], ["02.jpg", "l"]],
  'thay-co': [["01.jpg", "p"], ["02.jpg", "p"], ["03.jpg", "p"], ["04.jpg", "p"], ["05.jpg", "p"], ["06.jpg", "p"], ["07.jpg", "p"], ["08.jpg", "p"], ["09.jpg", "l"], ["10.jpg", "p"], ["11.jpg", "l"], ["12.jpg", "p"]],
  'ban-be': [["01.jpg", "l"], ["02.jpg", "l"], ["03.jpg", "p"], ["04.jpg", "l"], ["05.jpg", "l"], ["06.jpg", "p"], ["07.jpg", "l"], ["08.jpg", "l"], ["09.jpg", "l"]],
  'chang3': [["01.jpg", "p"], ["02.jpg", "p"]],
};
