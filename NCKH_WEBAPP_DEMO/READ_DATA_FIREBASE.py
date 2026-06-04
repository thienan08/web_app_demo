import firebase_admin
from firebase_admin import credentials, db
import json
import os
import time
from datetime import datetime

# =============================
# 1. Service Account JSON
# =============================
SERVICE_ACCOUNT_FILE = r"minhnode-1eacf-firebase-adminsdk-3fwer-8043de7f5c.json"

# =============================
# 2. Khởi tạo Firebase
# =============================
cred = credentials.Certificate(SERVICE_ACCOUNT_FILE)
firebase_admin.initialize_app(cred, {
    'databaseURL': 'https://minhnode-1eacf-default-rtdb.firebaseio.com'
})

# =============================
# 3. Danh sách node đọc
# =============================
nodes = {
    "ID1": "/IN_OUT/ID",
    "Trang_Thai_1": "/IN_OUT/Trang_Thai",
    "ID2": "/IN_OUT_2/ID",
    "Trang_Thai_2": "/IN_OUT_2/Trang_Thai",
    "TOTAL_1": "/TOTAL_PEOPLE/IN",
    "TOTAL_2": "/TOTAL_PEOPLE_2/IN",
    "ID_1": "/FINGER_DATA/ID1",
    "CHECK_1": "/FINGER_DATA/check1",
    "ID_2": "/FINGER_DATA/ID2",
    "CHECK_2": "/FINGER_DATA/check2"
}

# =============================
# 4. File lưu dữ liệu
# =============================
file_path = "DATA.json"

# =============================
# 5. Lưu trạng thái cũ
# =============================
last_data = {key: None for key in nodes}

# =============================
# 6. Mảng trạng thái cho 2 khu
# =============================
STATUS = {
    1: {"DUYET": [], "CHUA_DUYET": []},
    2: {"DUYET": [], "CHUA_DUYET": []}
}

print("⏳ Bắt đầu theo dõi Firebase...")

# =============================
# 7. Hàm xử lý duyệt / chưa duyệt
# =============================
def process_check(area, id_value, check_value):
    duyet = STATUS[area]["DUYET"]
    chua_duyet = STATUS[area]["CHUA_DUYET"]

    if id_value is None:
        return

    # 4 = DUYỆT (XANH)
    if check_value == 4:
        if id_value not in duyet:
            duyet.append(id_value)
        if id_value in chua_duyet:
            chua_duyet.remove(id_value)

    # 1 = CHƯA DUYỆT (ĐỎ)
    elif check_value == 1:
        if id_value not in chua_duyet:
            chua_duyet.append(id_value)
        if id_value in duyet:
            duyet.remove(id_value)

    # 5 = XÓA MÀU
    elif check_value == 5:
        if id_value in duyet:
            duyet.remove(id_value)
        if id_value in chua_duyet:
            chua_duyet.remove(id_value)


# =============================
# 8. Vòng lặp chính
# =============================
while True:
    try:
        updated = False
        record = {
            "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        }

        # ----- Đọc dữ liệu từ Firebase -----
        for name, path in nodes.items():
            ref = db.reference(path)
            value = ref.get()
            record[name] = value

            if value != last_data[name]:
                last_data[name] = value
                updated = True

        # ----- Xử lý Khu 1 -----
        process_check(
            area=1,
            id_value=record.get("ID_1"),
            check_value=record.get("CHECK_1")
        )

        # ----- Xử lý Khu 2 -----
        process_check(
            area=2,
            id_value=record.get("ID_2"),
            check_value=record.get("CHECK_2")
        )

        # ----- Nếu có thay đổi thì ghi file -----
        if updated:

            if os.path.exists(file_path):
                with open(file_path, "r", encoding="utf-8") as f:
                    try:
                        all_data = json.load(f)
                    except json.JSONDecodeError:
                        all_data = []
            else:
                all_data = []

            # Ghi trạng thái của 2 khu
            record["DUYET_1"] = STATUS[1]["DUYET"]
            record["CHUA_DUYET_1"] = STATUS[1]["CHUA_DUYET"]
            record["DUYET_2"] = STATUS[2]["DUYET"]
            record["CHUA_DUYET_2"] = STATUS[2]["CHUA_DUYET"]

            all_data.append(record)

            with open(file_path, "w", encoding="utf-8") as f:
                json.dump(all_data, f, ensure_ascii=False, indent=4)

            print("✅ Đã cập nhật dữ liệu:")
            print(json.dumps(record, indent=4, ensure_ascii=False))

        else:
            print("⏳ Không có thay đổi")

    except Exception as e:
        print("❌ Lỗi:", e)

    time.sleep(0.2)
