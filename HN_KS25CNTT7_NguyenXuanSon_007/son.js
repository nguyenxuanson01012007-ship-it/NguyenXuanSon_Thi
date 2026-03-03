const students = [
  {
    id: 1,
    name: "Nguyễn Văn A",
    maths: 8,
    literature: 4,
    english: 6,
    average: 6,
  },
  {
    id: 2,
    name: "Nguyễn Văn B",
    maths: 6,
    literature: 4,
    english: 8,
    average: 6,
  },
  {
    id: 3,
    name: "Nguyễn Văn C",
    maths: 4,
    literature: 4,
    english: 4,
    average: 4,
  },
  {
    id: 4,
    name: "Nguyễn Văn D",
    maths: 8,
    literature: 4,
    english: 3,
    average: 5,
  },
  {
    id: 5,
    name: "Nguyễn Văn E",
    maths: 3,
    literature: 4,
    english: 8,
    average: 5,
  },
];

// case 1
const displayStudent = () => {
  console.table(students);
};

// case 2
nextId = 6;
const addStudent = () => {
  let addName = prompt("Hay nhập tên sinh viên: ");
  if (!addName || addName === "") {
    alert("Lỗi hãy nhập lại !");
    return;
  }

  let addMaths = +prompt("Hãy nhập điểm Toán: ");
  if ((addMaths < 0 && addMaths > 10) || isNaN(addMaths)) {
    alert("Lỗi hãy nhập lại !");
    return;
  }

  let addLiterature = +prompt("Hãy nhập điểm Văn: ");
  if ((addLiterature < 0 && addLiterature > 10) || isNaN(addLiterature)) {
    alert("Lỗi hãy nhập lại !");
    return;
  }

  let addEnglish = +prompt("Hãy nhập điểm Tiếng Anh: ");
  if ((addEnglish < 0 && addEnglish > 10) || isNaN(addEnglish)) {
    alert("Lỗi hãy nhập lại !");
    return;
  }

  let addAverage = () => {
    students.reduce((studen) => {
      return (avege =
        (student.maths + student.literature + studen.english) / 3);
    });
  };

  const newSTD = {
    id: nextId++,
    name: addName,
    maths: addMaths,
    literature: addLiterature,
    english: addEnglish,
    average: addAverage,
  };
  students.push(newSTD);
};

// case 3
const deletteStuden = () => {
  let id = +prompt("Nhập ID muốn xoá:");
  let index = students.findIndex((s) => s.id === id);

  if (index === -1) return alert("Không tìm thấy!");

  students.splice(index, 1);
  alert("Xoá thành công!");
};

// case 4
const newStuden = (searchId) => {
  const updateID = students.find((u) => u.id === searchId);
  if (!updateID) {
    alert("Không tìm thấy ID");
    return;
  }

  let newName = prompt("Hay nhập tên sinh viên: ");
  if (!newName || newName === "") {
    alert("Lỗi hãy nhập lại !");
    return;
  }

  let newMaths = +prompt("Hãy nhập điểm Toán: ");
  if ((newMaths < 0 && newMaths > 10) || isNaN(newMaths)) {
    alert("Lỗi hãy nhập lại !");
    return;
  }

  let newLiterature = +prompt("Hãy nhập điểm Văn: ");
  if ((newLiterature < 0 && newLiterature > 10) || isNaN(newLiterature)) {
    alert("Lỗi hãy nhập lại !");
    return;
  }

  let newEnglish = +prompt("Hãy nhập điểm Tiếng Anh: ");
  if ((newEnglish < 0 && newEnglish > 10) || isNaN(newEnglish)) {
    alert("Lỗi hãy nhập lại !");
    return;
  }

  updateID.name = newName;
  updateID.maths = newMaths;
  updateID.literature = newLiterature;
  updateID.english = newEnglish;
  //   updateID.average = newAverage;

  alert("Cập nhật thành công!");
};

// case5
const addSearch = () => {
  let chocie = +prompt("1. Theo tên\n2. Id");

  let resu = [];

  if (chocie === 1) {
    let keywod = prompt("Hãy nhập tên: ");
    if (!keywod) {
      return;
    }
    keywod = keywod.toLowerCase();

    resu = students.filter((s) => {
      s.name.toLowerCase().includes(keywod);
    });
  } else if (chocie === 2) {
    let key = prompt("Hãy nhập ID: ");
    if (!key || isNaN(key)) {
      alert("Không hợp lệ");
      return;
    }
  }
  resu = students.filter((s) => {
    s.id.map(key);
  });
};

// case 6
const classify = () => {};

// case 7
const numberAverage = () => {};

// case 8
const searchAverage = () => {};

let chose;
do {
  chose = +prompt(
    `Menu
1. Hiển thị
2. Thêm sinh viên
3. Xóa sinh viên
4. Cập nhật thông tin sinh viên
5. Tìm sinh viên(Theo tên / Id)
6. Phân loại sinh viên
7. Tính điểm trung bình cả lớp 
8. Sắp theo điểm trung bình
9. Tìm kiếm sinh viên theo khoảng điểm
10. Tìm kiếm sinh viên theo khoảng điểm
0. Thoát
------------------------------------------

Lựa chọn của bạn: `,
  );
  switch (chose) {
    case 1:
      displayStudent();
      break;
    case 2:
      addStudent();
      break;
    case 3:
      deletteStuden();
      break;
    case 4:
      let searchId = +prompt("Hãy nhập Id muốn tìm: ");
      newStuden(searchId);
      break;
    case 5:
      addSearch();
      break;
    case 6:
      classify();
      break;
    case 7:
      numberAverage();
      break;
    case 8:
      searchAverage();
      break;
    case 9:
      break;
    case 10:
      break;
    case 0:
      alert("bạn đã thoát chương trình");
      break;

    default:
      alert("Lựa chọn của bạn không hợp lệ hãy nhập lại !");
      break;
  }
} while (chose !== 0);
