import json

FILE_PATH = "IOT\IOT\ESP32-connect-WEB-to-control-ON-OFF-DOOR-remotely-main\DATA.json.txt"  # dùng đúng tên file

try:
    with open(FILE_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)
    print("✅ Đọc dữ liệu thành công:")
    print(json.dumps(data, indent=4, ensure_ascii=False))
except FileNotFoundError:
    print(f"⚠️ Không tìm thấy file: {FILE_PATH}")
except json.JSONDecodeError:
    print(f"⚠️ File {FILE_PATH} không phải JSON hợp lệ!")
