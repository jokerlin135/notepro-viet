# Phase 1: Project Setup & Foundation - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md; this log preserves the alternatives considered.

**Date:** 2026-03-26
**Phase:** 1-Project Setup & Foundation
**Areas discussed:** Tên app, Schema Note, Vòng đời ghi chú nháp, Day-1 spike

---

## Tên app

| Option | Description | Selected |
|--------|-------------|----------|
| Chốt tên app chính thức trong Phase 1 | Khóa tên hiển thị ngay từ đầu | |
| Tạm dùng tên nội bộ | Dời quyết định naming sang phase sau | |
| Tên khác | Người dùng tự nhập tên cụ thể | ✓ |

**User's choice:** `NotePro`
**Notes:** Treat `NotePro` as the v1 in-app display name.

---

## Schema Note

| Option | Description | Selected |
|--------|-------------|----------|
| Dựng luôn schema đầy đủ v1 ngay từ đầu | Chuẩn bị sẵn cho reminder, auto-color, prep reminder, backup versioning | ✓ |
| Chỉ làm schema tối thiểu | Bổ sung dần ở các phase sau bằng migration | |

**User's choice:** Dựng luôn schema đầy đủ v1 ngay từ đầu
**Notes:** Planner should avoid a minimal placeholder schema and design Phase 1 around the approved v1 schema.

---

## Vòng đời ghi chú nháp

| Option | Description | Selected |
|--------|-------------|----------|
| Tạo draft ngay, lưu thật sau ký tự đầu tiên, quay lại khi trống thì tự xóa | Cân bằng trải nghiệm editor với việc tránh ghost notes | ✓ |
| Chỉ tạo note sau khi người dùng nhập nội dung | Không có draft tồn tại trước lần gõ đầu tiên | |
| Cách khác | Người dùng tự mô tả luồng khác | |

**User's choice:** Tạo draft ngay, lưu thật sau ký tự đầu tiên, quay lại khi trống thì tự xóa
**Notes:** Keep the 500ms debounce and no explicit Save button from the requirements.

---

## Day-1 spike

| Option | Description | Selected |
|--------|-------------|----------|
| Chỉ spike các blocker nền tảng: lunar lib, WheelPicker, `react-native-view-shot` | Giữ Phase 1 gọn và chỉ giải quyết các blocker đã có trong roadmap | |
| Spike luôn cả widget từ Phase 1 | Thêm kiểm tra tương thích widget ngay từ đầu | ✓ |
| Chỉ spike lunar lib, còn lại để phase sau | Thu hẹp scope spike về minimum | |
| Cách khác | Người dùng tự mô tả scope spike khác | |

**User's choice:** Spike luôn cả widget từ Phase 1
**Notes:** Record this as an early compatibility spike only. Widget implementation itself remains outside Phase 1.

---

## the agent's Discretion

- Exact internal module boundaries and naming remain open for planning as long as the locked product decisions above are preserved.

## Deferred Ideas

- Widget implementation remains deferred to its later roadmap phase; only the compatibility spike moves into Phase 1.
