// Khởi tạo các thông số
let btn1 = document.querySelector('#btn1'); // Bật quạt

let btn3 = document.querySelector('#btn3'); // Bật đèn

let btn5 = document.querySelector('#btn5'); // Bật đèn

let btn7 = document.querySelector('#btn7'); // Bật đèn


document.addEventListener('DOMContentLoaded', () => {
    const btn_CUA_1_ON = document.querySelector('#btn_CUA_1_ON');
    const btn_CUA_2_ON = document.querySelector('#btn_CUA_2_ON');
    const CUA_1 = document.querySelector('#CUA_1');
    const CUA_2 = document.querySelector('#CUA_2');

    if (btn_CUA_1_ON) {
        btn_CUA_1_ON.addEventListener('click', () => {
            if (CUA_1) CUA_1.src = "img/exit.png";
            firebase.database().ref("CUA_1").set({device1: 1});
            // Sau 5 giây thì tắt đèn
            setTimeout(() => {
                if (CUA_1) CUA_1.src = "img/lock.png";
                firebase.database().ref("CUA_1").set({device1: 0});
            }, 10000); // 5000 ms = 5 giây
        });
    }

    if (btn_CUA_2_ON) {
        btn_CUA_2_ON.addEventListener('click', () => {
            if (CUA_2) CUA_2.src = "img/exit.png";
            firebase.database().ref("CUA_2").set({device1: 1});
            // Sau 5 giây thì tắt quạt
            setTimeout(() => {
                if (CUA_2) CUA_2.src = "img/lock.png";
                firebase.database().ref("CUA_2").set({device1: 0});
            }, 10000);
        });
    }
});

let CUA_1 = document.querySelector('#CUA_1');
let CUA_2 = document.querySelector('#CUA_2');


let btn11 = document.querySelector('#CLEAR_STORAGE'); // Tắt đèn
let btn13 = document.querySelector('#btn13');
let btn14 = document.querySelector('#btn14');
let btn15 = document.querySelector('#btn15');
let btn16 = document.querySelector('#btn16');

// Khởi tạo state từ localStorage nếu có
let state1 = 0;
let state2 = 0;
let state3 = 0;
let state4 = 0;
let state5 = 0;

let device1Img = document.querySelector('#device1'); // Ảnh quạt  /* là cái id cho biết thông tin ảnh
let device2Img = document.querySelector('#device2'); // Ảnh đèn
let device3Img = document.querySelector('#device3'); // Ảnh đèn
let device4Img = document.querySelector('#device4'); // Ảnh đèn

let device5Img = document.querySelector('#CUA_1'); // Ảnh đèn
let device6Img = document.querySelector('#CUA_2'); // Ảnh đèn
// Functions nút bấm

if (btn1) {
    btn1.addEventListener('click', () => {
        state1 = state1 == 0 ? 1 : 0;
        UpdateImage1();
        updateDeviceButtonUI('btn1', state1);
        firebase.database().ref("thietbi1").set({device1: state1});
    });
}

if (btn3) {
    btn3.addEventListener('click', () => {
        state2 = state2 == 0 ? 1 : 0;
        UpdateImage2();
        updateDeviceButtonUI('btn3', state2);
        firebase.database().ref("thietbi2").set({device2: state2});
    });
}

if (btn5) {
    btn5.addEventListener('click', () => {
        state3 = state3 == 0 ? 1 : 0;
        UpdateImage3();
        updateDeviceButtonUI('btn5', state3);
        firebase.database().ref("thietbi3").set({device3: state3});
    });
}

if (btn7) {
    btn7.addEventListener('click', () => {
        state4 = state4 == 0 ? 1 : 0;
        UpdateImage4();
        updateDeviceButtonUI('btn7', state4);
        firebase.database().ref("thietbi4").set({device4: state4});
    });
}

const btn9 = document.querySelector('#btn9');
const btn10 = document.querySelector('#btn10');

if (btn9) {
    btn9.addEventListener('click', () => {
        state5 = 1;
        firebase.database().ref("thietbi1").set({device1: 1})
        firebase.database().ref("thietbi2").set({device2: 1})
        firebase.database().ref("thietbi3").set({device3: 1})
        firebase.database().ref("thietbi4").set({device4: 1})
        UpdateALL();
    });
}

if (btn10) {
    btn10.addEventListener('click', () => {
        state5 = 0;
        firebase.database().ref("thietbi1").set({device1: 0})
        firebase.database().ref("thietbi2").set({device2: 0})
        firebase.database().ref("thietbi3").set({device3: 0})
        firebase.database().ref("thietbi4").set({device4: 0})
        UpdateALL();
    });
}

if (btn11) {
    btn11.addEventListener('click', () => {
        localStorage.removeItem("dataList");
        localStorage.removeItem("dataList_B"); 
        let tableBody = document.querySelector("#dataTable tbody");
        if (tableBody) tableBody.innerHTML = ""; 
    });
}

if (btn13) {
    btn13.addEventListener('click', () => {
        console.log("Button đã được nhấn!");
        firebase.database().ref("FINGER_DATA").set({check1: 1});
    });
}

// Chờ DOM tải xong trước khi thực hiện hành động
document.addEventListener("DOMContentLoaded", function () {
    console.log("Script loaded, checking elements...");

    let fanImage = document.getElementById("fanImage");
    let speakerImage = document.getElementById("speakerImage");

    if (!fanImage || !speakerImage) {
        console.error("Không tìm thấy fanImage hoặc speakerImage");
    }

    // Gán sự kiện cho các nút bật/tắt
    const device20 = document.getElementById("device20");
    const device21 = document.getElementById("device21");
    const device22 = document.getElementById("device22");
    const device23 = document.getElementById("device23");

    if (device20) device20.addEventListener("click", turnOnFan);
    if (device21) device21.addEventListener("click", turnOffFan);
    if (device22) device22.addEventListener("click", turnOnSpeaker);
    if (device23) device23.addEventListener("click", turnOffSpeaker);
});

// Hàm bật/tắt quạt
function UpdateImage1(){
    firebase.database().ref("thietbi1/device1").once("value")
        .then((snapshot) => {
          const thietbi1 = snapshot.val();

          if (thietbi1 === 1) {
            if (device1Img) device1Img.src = "img/lamp_on.png";
            state1 = 1;
            updateDeviceButtonUI('btn1', 1);
          } else {
            if (device1Img) device1Img.src = "img/lamp_off.png";
            state1 = 0;
            updateDeviceButtonUI('btn1', 0);
          }
        });
}

function UpdateImage2(){
    firebase.database().ref("thietbi2/device2").once("value")
        .then((snapshot) => {
          const thietbi2 = snapshot.val();

          if (thietbi2 === 1) {
            if (device2Img) device2Img.src = "img/lamp_on.png";
            state2 = 1;
            updateDeviceButtonUI('btn3', 1);
          } else {
            if (device2Img) device2Img.src = "img/lamp_off.png";
            state2 = 0;
            updateDeviceButtonUI('btn3', 0);
          }
        });
}

function UpdateImage3(){
    firebase.database().ref("thietbi3/device3").once("value")
        .then((snapshot) => {
          const thietbi3 = snapshot.val();

          if (thietbi3 === 1) {
            if (device3Img) device3Img.src = "img/lamp_on.png";
            state3 = 1;
            updateDeviceButtonUI('btn5', 1);
          } else {
            if (device3Img) device3Img.src = "img/lamp_off.png";
            state3 = 0;
            updateDeviceButtonUI('btn5', 0);
          }
        });
}

function UpdateImage4(){
    firebase.database().ref("thietbi4/device4").once("value")
        .then((snapshot) => {
          const thietbi4 = snapshot.val();

          if (thietbi4 === 1) {
            if (device4Img) device4Img.src = "img/lamp_on.png";
            state4 = 1;
            updateDeviceButtonUI('btn7', 1);
          } else {
            if (device4Img) device4Img.src = "img/lamp_off.png";
            state4 = 0;
            updateDeviceButtonUI('btn7', 0);
          }
        });
}

function UpdateImage5(){
    firebase.database().ref("CUA_1/device1").once("value")
        .then((snapshot) => {
          const thietbi5 = snapshot.val();

          if (thietbi5 === 1) {
            if (CUA_1) CUA_1.src = "img/exit.png";
          } else {
            if (CUA_1) CUA_1.src = "img/lock.png";
          }       
        });
}

function UpdateImage6(){
    firebase.database().ref("CUA_2/device1").once("value")
        .then((snapshot) => {
          const thietbi6 = snapshot.val();
          if (thietbi6 === 1) {
            if (CUA_2) CUA_2.src = "img/exit.png";
          } else {
            if (CUA_2) CUA_2.src = "img/lock.png";
          }
        });
}

function UpdateALL(){
    if (state5 == 1) {
        state1 = 1;
        state2 = 1;
        state3 = 1;
        state4 = 1;
    } else if(state5 == 0) {
        state1 = 0;
        state2 = 0;
        state3 = 0;
        state4 = 0;
    }
    state5 = 3;
    UpdateImage1();
    UpdateImage2();
    UpdateImage3();
    UpdateImage4();
    
    // Cập nhật UI buttons đồng bộ
    updateDeviceButtonUI('btn1', state1);
    updateDeviceButtonUI('btn3', state2);
    updateDeviceButtonUI('btn5', state3);
    updateDeviceButtonUI('btn7', state4);
}

// Hàm cập nhật UI button
function updateDeviceButtonUI(btnId, isActive) {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    
    const statusEl = btn.querySelector('.device-status');
    
    if (isActive) {
        btn.classList.add('active');
        if (statusEl) statusEl.textContent = 'BẬT';
    } else {
        btn.classList.remove('active');
        if (statusEl) statusEl.textContent = 'TẮT';
    }
}

function createButtonMatrix(rows, cols) {
    const container = document.getElementById('buttonGrid');
    if (!container) return;
    
    container.innerHTML = '';  // Xóa nội dung cũ nếu có
    container.style.display = 'grid';
    container.style.gridTemplateColumns = `repeat(${cols}, 50px)`; // 50px cho mỗi cột
    container.style.gridGap = '5px';

    for (let i = 0; i < rows * cols; i++) {
        const btn = document.createElement('button');
        btn.textContent = i + 1;
        btn.style.height = '50px';
        btn.style.width = '50px';
        btn.classList.add('matrix-button');  // Bạn có thể style thêm qua CSS nếu muốn
        btn.addEventListener('click', () => {
            const input1 = document.getElementById('inputNumber1');
            if (input1) input1.value = i + 1;
        });
        container.appendChild(btn);
    }
}

// Gọi hàm để tạo ma trận 3x3 nút
if (document.getElementById('buttonGrid')) {
    createButtonMatrix(3, 3);
}
<script>
    const sidebar = document.getElementById('mainSidebar');
    const collapseBtn = document.getElementById('collapseToggle');

    collapseBtn.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
    });
</script>
