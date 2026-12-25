# AGENTS.md - Tài liệu Chuẩn hóa Quy chuẩn & Dữ liệu Hệ thống WMS

> **Ban Sản phẩm - Công nghệ VnExpress**  
> *Single Source of Truth (SSOT)*: Tài liệu quy chuẩn hóa toàn bộ cấu trúc dữ liệu, danh mục thực thể, quy tắc nghiệp vụ và giao diện của Hệ thống Quản lý Công việc & Dự án (WMS). Mọi cập nhật trong hệ thống phải tuân thủ nghiêm ngặt theo tài liệu này.

> **QUY TẮC MẶC ĐỊNH BẮT BUỘC (GLOBAL MANDATORY RULE)**: khi làm bất cứ việc gì (lập trình, thiết kế UI/UX, viết văn bản, phản hồi, biên tập thông báo, nhãn dữ liệu...) **bắt buộc phải tham chiếu các tiêu chuẩn từ [EDITOR.md](file:///Volumes/Data/Code/product-task-management/EDITOR.md)** với các tiêu chí tối thượng: **Ngắn gọn, súc tích, trọng tâm, Facts first, KISS, thể chủ động, cắt bỏ từ đệm thừa và không rườm rà**.

---

## MỤC LỤC
1. [Nhóm 1: Quản lý Công việc (Tasks Specification)](#1-nhóm-1-quản-lý-công-việc-tasks-specification)
2. [Nhóm 2: Quản lý Dự án (Projects Specification)](#2-nhóm-2-quản-lý-dự-án-projects-specification)
3. [Nhóm 3: Quản lý Nhân sự & Phân vai (Members & Roles Specification)](#3-nhóm-3-quản-lý-nhân-sự--phân-vai-members--roles-specification)
4. [Nhóm 4: Tính năng Hệ thống (Features Specification)](#4-nhóm-4-tính-năng-hệ-thống-features-specification)
   - [4.8. Quy chuẩn Hệ thống Chuyển động & Hoạt họa Giao diện (Framer Motion Standards)](#48-quy-chuẩn-hệ-thống-chuyển-động--hoạt-họa-giao-diện-motion--transitions-specification---framer-motion-standards)
   - [4.9. Quy chuẩn Hệ thống Phân quyền Truy cập (Role-Based Access Control - RBAC)](#49-quy-chuẩn-hệ-thống-phân-quyền-truy-cập-role-based-access-control---rbac)
   - [4.10. Quy chuẩn Mặc định Góc nhìn khi Truy cập (Default Perspectives by RBAC)](#410-quy-chuẩn-mặc-định-góc-nhìn-khi-truy-cập-default-perspectives-by-rbac)
   - [4.11. Thanh Điều kiện Lọc Neo Cố định (Active Filters Bar)](#411-thanh-điều-kiện-lọc-neo-cố-định-active-filters-bar)
   - [4.13. Hệ thống Thông báo Cá nhân Right Sidebar (Targeted Notifications Drawer)](#413-hệ-thống-thông-báo-cá-nhân-right-sidebar-targeted-notifications-drawer)
   - [4.14. Quy chuẩn Thời gian làm việc & Mục Thiết lập trong Workspace (Working Time & Admin Settings)](#414-quy-chuẩn-thời-gian-làm-việc--mục-thiết-lập-trong-workspace-working-time--admin-settings-specification)
   - [4.15. Quy chuẩn Friendly URL & Deep Linking (Semantic Routing Specification)](#415-quy-chuẩn-friendly-url--deep-linking-semantic-routing-specification)
   - [4.16. Quy chuẩn Cảnh báo Giai đoạn & Deadline Dự án trước 3 ngày (Project & Phase Deadline Alerts)](#416-quy-chuẩn-cảnh-báo-giai-đoạn--deadline-dự-án-trước-3-ngày-project--phase-deadline-alerts-specification)
   - [4.17. Quy chuẩn Tự động Refresh Hệ thống sau mỗi 3 Giờ (Auto-Refresh System Specification)](#417-quy-chuẩn-tự-động-refresh-hệ-thống-sau-mỗi-3-giờ-auto-refresh-system-specification)
   - [4.18. Quy chuẩn Thao tác Nhanh & Trải nghiệm Mobile (Quick Actions & Mobile UX)](#418-quy-chuẩn-thao-tác-nhanh--trải-nghiệm-mobile-quick-actions--mobile-ux-specification)
   - [4.20. Connector Claude (MCP Server)](#420-connector-claude-mcp-server)
   - [4.19. Phân tích Hiệu quả Team (Team Performance Analysis)](#419-phân-tích-hiệu-quả-team-team-performance-analysis)
   - [4.21. Ước lượng thời gian & Gợi ý việc tiếp theo](#421-ước-lượng-thời-gian--gợi-ý-việc-tiếp-theo-estimate--next-task-suggestions)
   - [4.22. Tải & Lưu công việc](#422-tải--lưu-công-việc-task-loading--save-queue)

---

# 1. NHÓM 1: QUẢN LÝ CÔNG VIỆC (TASKS SPECIFICATION)

### 1.1. Cấu trúc Dữ liệu Chuẩn của một Công việc (Task Data Model)
Mỗi công việc trong hệ thống được định nghĩa đầy đủ theo các thuộc tính sau:

| Thuộc tính | Kiểu dữ liệu | Bắt buộc | Mô tả & Quy chuẩn |
|---|---|---|---|
| `id` | `string` | Có | Định danh duy nhất (UUID hoặc chuỗi hash dạng `task_xxx`). |
| `title` | `string` | Có | Tiêu đề công việc ngắn gọn, rõ ràng, phản ánh đúng hành động (Action-oriented). |
| `projectId` | `string` | Có | Khóa ngoại liên kết với Dự án (`ProjectItem.id`). |
| `projectName` | `string` | Có | Tên hiển thị của dự án (phục vụ hiển thị nhanh không cần join). |
| `team` | `TeamType` | Có | Nhóm chuyên môn chịu trách nhiệm: `'Product Manager'` \| `'UX/UI Designer'` \| `'SEO'` \| `'Data'`. |
| `assignee` | `string` | Có | Họ tên thành viên phụ trách chính (thuộc nhóm Product hoặc Stakeholder). |
| `priority` | `PriorityLevel` | Có | Mức độ ưu tiên: `'Khẩn cấp'` (Đỏ) \| `'Bình thường'` (Xám/Trung tính). |
| `dueDate` | `string` | Có | Ngày hạn hoàn thành theo định dạng chuẩn ISO `YYYY-MM-DD`. |
| `estimateMinutes` | `number` | Không | Ước lượng thời gian làm, tính bằng phút. Bắt buộc khi tự đăng ký việc trên app (mục 4.21). |
| `status` | `TaskStatus` | Có | 4 trạng thái công việc chuẩn: `'Chưa làm'` (Mặc định khi tạo việc) \| `'Đang làm'` \| `'Bị nghẽn'` \| `'Hoàn thành'`. |
| `progress` | `number` | Có | Tiến độ hoàn thành thực tế từ `0` đến `100` (%). Mặc định khởi tạo `0%`. |
| `notes` | `string` | Không | Ghi chú hướng dẫn thực hiện, tiêu chí nghiệm thu hoặc checklist nội bộ. |
| `resultLink` | `string` | Không | Đường dẫn tài liệu kết quả (Link Figma, PRD Google Docs, Ticket Jira, Báo cáo, Code). |
| `tags` | `string[]` | Không | Mảng nhãn phân loại bổ sung (ví dụ: `['Gấp', 'Họp BBT', 'Release']`). |
| `logs` | `TaskLogItem[]` | Có | Mảng lịch sử thay đổi công việc tự động lưu vết (Audit Trail). |
| `createdAt` | `string` | Có | Thời điểm tạo công việc (ISO Timestamp). |
| `updatedAt` | `string` | Có | Thời điểm cập nhật lần cuối (ISO Timestamp). |

### 1.2. Cấu trúc Nhật ký Công việc (Task Log Item)
Mỗi lần công việc có chỉnh sửa (đổi trạng thái, đổi hạn, đổi người nhận, cập nhật link kết quả...), hệ thống tự động sinh 1 bản ghi lịch sử:
- `id`: Định danh bản ghi log.
- `author`: Họ tên người thực hiện điều chỉnh (lấy từ tài khoản đang đăng nhập).
- `timestamp`: Thời gian ghi nhận (ISO timestamp, hiển thị chuẩn giao diện gồm cả ngày và giờ phút dạng `Fri, 20 Nov 2026 • 14:30`).
- `action`: Hành động ngắn gọn (Tạo mới, Đổi trạng thái, Đổi hạn, Thêm ghi chú...).
- `details`: Chi tiết thay đổi (Giá trị cũ ➔ Giá trị mới).

### 1.3. Quy tắc Nghiệp vụ Thời hạn & Trạng thái
1. **Trạng thái Mặc định khi Giao việc (Default Status)**: Mọi công việc khi được thêm mới từ thanh Quick Add Bar hoặc tạo trong hệ thống mặc định ở trạng thái `'Chưa làm'` với tiến độ `progress = 0%`.
2. **Cảnh báo Quá hạn (Overdue)**: Khi ngày hiện tại > `dueDate` và trạng thái khác `'Hoàn thành'`. Hiển thị nhãn đỏ và cảnh báo nổi bật.
3. **Đến hạn Hôm nay (Due Today)**: Khi `dueDate` = ngày hiện tại và trạng thái khác `'Hoàn thành'`. Hiển thị nhãn vàng hổ phách.
4. **Sắp đến hạn (Due Soon)**: Khi hạn hoàn thành trong vòng 2 ngày tới.
5. **Đánh dấu Hoàn thành (Quick Toggle)**:
   - Khi bấm checkbox hoàn thành: Trạng thái chuyển thành `'Hoàn thành'`, `progress` chuyển thành `100%`.
   - Khi bỏ chọn hoàn thành: Trạng thái chuyển về `'Chưa làm'` hoặc `'Đang làm'`, `progress` giữ theo giá trị trước đó (hoặc mặc định `0%`/`50%`).
6. **Bắt buộc nhập Link hoàn thành đúng định dạng URL khi chuyển trạng thái Hoàn thành**:
   - Khi bấm checkbox hoàn thành hoặc chuyển dropdown sang `'Hoàn thành'`: Nếu công việc chưa có link kết quả hoặc link hiện tại không đúng định dạng URL (`!isValidUrl(resultLink)`), hệ thống bắt buộc mở modal `CompleteTaskModal` yêu cầu nhập Link hoàn thành (Figma, PRD, Báo cáo, Code, Staging...). Cho phép bấm nhanh "Dùng link làm việc" nếu công việc đã có sẵn `workLink` hợp lệ.
   - **Quy chuẩn Kiểm tra Định dạng URL (`urlValidator.ts`)**:
     - Bắt buộc là đường dẫn URL hợp lệ: Chấp nhận URL có protocol (`https://...`, `http://...`) hoặc domain hợp lệ (`figma.com/...`, `vnexpress.net/...`, `jira.vne.internal/...`, `localhost:3000`).
     - Tự động chuẩn hóa (`normalizeUrl`): Bổ sung tiền tố `https://` nếu người dùng nhập domain mà không gõ protocol, đảm bảo link luôn click được và hiển thị nút "Mở kiểm tra".
     - Tuyệt đối từ chối các chuỗi không phải URL: Ký tự rỗng, văn bản tự do ("xong rồi", "đã làm", "ok", "test", "done"), số đơn lẻ ("12345"), chuỗi chứa dấu cách hoặc xuống dòng.
   - Trong giao diện chi tiết `TaskDetailDrawer`: Bắt buộc nhập `Link hoàn thành` đúng định dạng URL khi trạng thái là `'Hoàn thành'`. Đồng thời nếu nhập `Link làm việc` (`workLink`) cũng phải tuân thủ chuẩn URL hợp lệ. Hệ thống chặn lưu và hiển thị cảnh báo đỏ trực quan nếu link không hợp lệ.
   - Khi chọn trạng thái `'Đang làm'`: **Không bắt buộc** nhập Link làm việc (`workLink`).
7. **Sắp xếp Khối Việc Đã hoàn thành (Completed Tasks Ordering)**: Danh sách công việc thuộc khối "Đã hoàn thành" trên trang Công việc bắt buộc được sắp xếp theo thời gian từ mới nhất đến cũ nhất (descending) dựa trên ngày hạn hoàn thành (`dueDate`) và thời điểm hoàn thành (`completedAt`). Các công việc có hạn hoặc hoàn thành gần đây nhất luôn được hiển thị ở vị trí đầu tiên.
8. **Quyền Admin Xử lý & Xác nhận Hoàn thành Đúng hạn cho Tất cả Công việc (Admin On-Time Resolution for All Tasks)**:
   - **Bối cảnh nghiệp vụ**: Thành viên thực tế đã hoàn thành công việc từ hôm trước nhưng quên nộp link kết quả và quên bấm 'Hoàn thành' khiến công việc bị ghi nhận là 'Hoàn thành sau hạn (+N ngày)' hoặc bị quá hạn.
   - **Đặc quyền Admin (`getUserRole === 'Admin'`)**: Cho phép Admin chuyển một công việc từ Hoàn thành quá hạn (hoặc bất kỳ trạng thái nào: Chưa làm, Đang làm, Bị nghẽn, Quá hạn) sang **Hoàn thành đúng hạn**:
     - **Nút bấm 1-click `⚡ Hoàn thành đúng hạn` / `⚡ Chuyển sang đúng hạn`**: Đặt `completedAt` về ngày hạn hoàn thành (`${dueDate}T17:30:00`), tự động chuyển `status = 'Hoàn thành'` và `progress = 100%`. Nếu chưa có `resultLink`, hệ thống yêu cầu Admin nhập link kết quả (hoặc dùng nhanh `workLink` nếu có) để bảo đảm tuân thủ quy chuẩn link kết quả hợp lệ.
     - **Nút `🕒 Đổi ngày hoàn thành`**: Mở modal cho phép Admin chọn ngày hoàn thành thực tế trong quá khứ, giờ hoàn thành, link kết quả và ghi chú giải trình.
     - **Chống trùng lặp nhật ký kiểm toán (Log Deduplication)**: Hệ thống sử dụng hàm chuẩn hóa `deduplicateTaskLogs`, tuyệt đối không ghi bản ghi nhật ký nếu `oldValue === newValue`, tự động loại bỏ các bản ghi trùng người tạo, trùng hành động, trùng chi tiết thay đổi và thời điểm trong vòng 3 phút trên toàn bộ hệ thống (Drawer, Supabase và LocalStorage).

### 1.4. Giao diện Chi tiết Công việc (TaskDetailDrawer)
- Giao diện dạng **Right Sidebar Drawer** trượt từ bên phải sang (chiều rộng tối ưu ~500-550px).
- Hỗ trợ 2 Tabs điều hướng chính:
  1. **Tab `Thông tin`**: Hiển thị và chỉnh sửa các trường thông tin tác nghiệp chuẩn hóa:
     - **Công việc**: Textarea tiêu đề công việc đưa lên đầu tiên, **bắt buộc sử dụng font `Merriweather Sans` (`font-title`)**.
     - **Trạng thái**: Dropdown chọn 4 trạng thái chuẩn (`Chưa làm`, `Đang làm`, `Bị nghẽn`, `Hoàn thành`). Kèm ô nhập lý do nếu chọn `Bị nghẽn`. Không bắt buộc nhập Link làm việc khi chọn `Đang làm`.
     - **Link làm việc (Figma, Google, Notion,...)**: Ô nhập đường dẫn làm việc (luôn được nhập trước), hỗ trợ nút mở link nhanh. Bắt buộc hiển thị dòng lưu ý: `* Lưu ý: Đảm bảo các thành viên Product có thể truy cập link.`
     - **Link kết quả (Figma, Beta, Production...)**: Ô nhập đường dẫn kết quả sản phẩm. Hỗ trợ tùy chọn **"Link kết quả và Link làm việc là một"** (Checkbox đồng bộ tự động giá trị từ Link làm việc để tránh phải nhập 2 lần, tự động khóa ô nhập và mở link tương ứng). Bắt buộc hiển thị dòng lưu ý: `* Lưu ý: Đảm bảo các thành viên Product có thể truy cập link.`
     - **Dự án**: Dropdown chọn dự án thuộc hệ thống.
     - **Giai đoạn**: Dropdown chọn giai đoạn dự án tương ứng.
     - **Phụ trách**: Dropdown chọn người phụ trách (chỉ hiển thị họ tên, không kèm IP Phone).
     - **Hạn hoàn thành**: Chọn ngày hạn kèm dòng xem trước định dạng chuẩn (ví dụ: `"Sun, 02 Aug 2026"`, `"Sun, 02 Aug 2026 • 14:30"`, `Hôm qua (Sun, 02 Aug 2026)`).
     - **Ưu tiên = Khẩn cấp**: Dạng Checkbox, tick chọn để đánh dấu công việc Khẩn cấp.
     - **Bình luận & Trao đổi**: Khối trao đổi thông tin công việc gồm **Người gửi** (Cố định là tài khoản đang đăng nhập, hiển thị dạng read-only, tuyệt đối không cho phép chọn người khác), **Nội dung bình luận** (Hỗ trợ gõ `@` để bung popup gợi ý và tag toàn bộ nhân sự hệ thống gồm cả ban Product và ngoài Product), nút **Gửi bình luận** gửi tức thì (hoặc phím tắt `Ctrl+Enter` / `Cmd+Enter`), danh sách các trao đổi gần đây của công việc có highlight tag `@`. Tự động kích hoạt luồng thông báo trao đổi: bắn thông báo nhắc đến bạn cho nhân sự được tag `@`, thông báo phản hồi cho người phụ trách và các nhân sự từng tham gia trao đổi trong công việc (loại trừ người gửi, chống trùng lặp, biên tập theo EDITOR.md).
  2. **Tab `Lịch sử`**: Dòng thời gian tự động hiển thị đầy đủ lịch sử thay đổi (Audit Log): Ai đã sửa gì, lúc nào, nội dung bình luận / ghi chú (hỗ trợ hiển thị nổi bật các tag `@Nhân sự`). Khu vực "Thêm bình luận / Trao đổi mới" cũng cố định người ghi là tài khoản đang đăng nhập và hỗ trợ gõ `@` để tag toàn bộ nhân sự.
- **Nút bấm tác vụ Footer**:
  - Nút **`Xoá`** (màu đỏ, icon `Trash2`) thay cho tên gọi cũ "Xóa việc".
  - Nút **`Đóng`** và **`Lưu thay đổi`**.
- **Các trường không áp dụng (Bỏ khỏi giao diện Drawer)**: Nhóm đảm nhận, Product Owners, Ghi chú & Chi tiết bổ sung.
- Thao tác nhanh: Lưu thay đổi với phím tắt `Ctrl+S` / `Cmd+S`, đóng nhanh bằng phím `ESC`.

### 1.5. Quy chuẩn Bố cục Hàng Công việc (Task Item Row Specification)
1. **Bố cục 2 Tầng Cân bằng, Thoáng & Nhẹ nhàng (Clean 2-Level Balanced Layout)**:
   - **Tuyệt đối không bọc nhiều khối hộp (No Heavy Box Stacking)**: Không bao quanh từng thông tin tác nghiệp (Giai đoạn, Nhân sự, Hạn, Mức độ) bằng các thẻ pill đóng khung có viền (`border`) và nền màu (`background`) xếp chồng chất gây nặng nề, tức mắt.
   - **Tầng 1 (Hàng trên)**:
     - *Bên trái*: Checkbox hoàn thành (tròn kiểu Google Tasks), Tiêu đề công việc (`font-title` Merriweather Sans đậm rõ ràng, không kèm dòng mô tả nhỏ bên dưới để giữ giao diện tinh gọn), Cảnh báo nghẽn (nếu bị nghẽn).
     - *Bên phải*: Dropdown chuyển trạng thái nhanh (`TaskStatus`) và các nút tác vụ nhanh (Xóa, Xem chi tiết).
   - **Tầng 2 (Hàng dưới - Thanh siêu dữ liệu dàn trải cân đối)**: Thụt lề `pl-8` thẳng hàng với tiêu đề công việc, dàn trải đều sang 2 bên trên một hàng duy nhất:
     - *Bên trái*: Tên dự án (nếu bật), Link làm việc (`Link`), Link kết quả (`CheckCircle2`).
     - *Bên phải (`ml-auto`)*: Cụm thông tin tác nghiệp dàn ngang gồm: **Giai đoạn** (`phaseName`) • **Nhân sự** (`assignee`) • **Thời gian** (`dueDate`) • **Mức độ** (`priority` - chỉ hiện khi khẩn cấp/ưu tiên cao), phân tách bằng dấu chấm `•` tinh tế và micro-icons.
2. **Quy chuẩn Font chữ & Hiển thị Thời gian / Ngày tháng**:
   - **Định dạng hiển thị hạn**: Trong danh sách công việc, hiển thị hạn theo quy chuẩn: `Hôm nay`, `Hôm qua`, `Ngày mai`; nếu nằm ngoài 3 thời gian này mới hiển thị `"Tue, 15 Sep 2026"` (sử dụng hàm `formatTaskDueDisplay(dueDate)`).
   - **Tuyệt đối sử dụng font `Merriweather Sans` (`font-ui`)**, không dùng font `Roboto Mono` (`font-num`).
   - Phân cấp màu chữ trực quan theo tình trạng: Đỏ cho Quá hạn, Cam cho Hôm nay, Vàng cho Sắp đến hạn, Xám trung tính cho ngày bình thường (không dùng nền hộp).
3. **Quy chuẩn Nhận diện Việc của Tôi**:
   - **Không dùng tag `⭐ Việc của bạn`**: Bỏ tag riêng biệt cạnh tiêu đề để tránh rác giao diện.
   - **Nhận diện nhẹ nhàng, tinh tế tại phần Nhân sự (`assignee`)**: Chữ đổi sang màu mận VnExpress `#963861 font-semibold` kèm chip `Tôi` nhỏ gọn (`bg-[#963861]/10 text-[#963861]`).
   - Giữ dải màu viền trái `border-l-4 border-l-[#963861]` and nền phớt nhẹ `bg-[#fffbfd]` trên toàn bộ thẻ hàng công việc để nhận diện ngoại vi tức thì mà không gây rối mắt.
4. **Quy chuẩn Tiêu đề Khối Công việc Đang thực hiện & Phân nhóm Dự án**:
   - Tiêu đề danh sách: Text **`Công việc đang thực hiện (xx)`** sử dụng kiểu chữ thường (`font-normal`), không in đậm (`font-bold`) để tạo cảm giác nhẹ nhàng, tinh gọn cho giao diện.
   - Tiêu đề nhóm dự án: Tên dự án sử dụng `font-normal` (bỏ `font-bold`), sử dụng biểu tượng thư mục đơn giản (`Folder` icon thanh mảnh từ bộ Lucide) thay cho emoji thư mục vàng cũ.
5. **Bố cục 2 Cột Phân nhóm Dự án (2-Column Project Grouping Layout)**:
   - **Cột Trái (Project Anchor Rail ~220px)**: Đặt tên dự án lệch hẳn sang trái bên ngoài card công việc (`font-title` Merriweather Sans, `font-normal`, text `#202020`), icon thư mục `Folder` thanh mảnh, nhãn mã dự án (`code`), số lượng việc (`xx việc`). Neo cố định (`md:sticky md:top-24 self-start`) tự động pin theo khi dự án có nhiều công việc lúc cuộn màn hình.
   - **Tách 2 Vùng Tương tác Độc lập tại Cột Trái**:
     - **Vùng 1 (Tên dự án & Mã dự án)**: Bấm vào để **lọc danh sách công việc theo dự án** đó (bấm lại để bỏ lọc và xem tất cả).
     - **Vùng 2 ("Thông tin dự án →")**: Thay thế text cũ `"Chi tiết"`, bấm vào để **mở Right Sidebar Drawer** hiển thị toàn bộ thông tin chi tiết dự án.
   - **Cột Phải (Task List Card - Flex-1)**: Khối card công việc màu trắng chuẩn nguyên bản (`bg-white rounded-[12px] border border-[#e0e0e0] shadow-2xs divide-y divide-[#f0f0f0]`), chứa đầy đủ các hàng công việc (`TaskItemRow`) với trải nghiệm rộng thoáng, giải phóng hoàn toàn các thanh bar ngang cắt vụn giao diện.
7. **Quy chuẩn Trình bày Dự án 1 Dòng trên Mobile (Mobile 1-Line Project Header)**:
   - Trên thiết bị di động (`< 768px`), khối tiêu đề dự án bắt buộc rút gọn thành **1 dòng ngang duy nhất** (`flex items-center justify-between`):
     - *Bên trái*: Biểu tượng `Folder` thanh mảnh, Tên dự án (`font-semibold text-[#202020]`), Mã dự án (`code` - chip nhỏ), và Số lượng việc `(xx)`. Bấm vào vùng này để lọc công việc theo dự án (bấm lại để bỏ lọc).
     - *Bên phải*: Mũi tên `→` sắc nét, bấm vào để mở Right Sidebar Drawer thông tin dự án. Cắt bỏ hoàn toàn text dài dòng `"Thông tin dự án"`.
8. **Quy chuẩn Trình bày Hàng Công việc Thoáng đãng trên Mobile (Spacious Mobile Task Row)**:
   - *Tầng 1 (Hàng tiêu đề)*: Checkbox tròn bên trái, Tiêu đề công việc chiếm **trọn vẹn 100% chiều ngang còn lại** (`font-semibold leading-normal break-words`), không bị bất kỳ dropdown nào chèn ép gây vỡ vụn từ ngữ; góc phải chỉ giữ nút chevron `›` mở chi tiết.
   - *Lý do nghẽn*: Hiển thị đầy đủ nội dung bọc tự nhiên bên dưới tiêu đề (`pl-8`), không cắt cụt (no truncate).
   - *Tầng 2 (Thanh tác nghiệp thẳng hàng `pl-8`)*: Dropdown trạng thái nhỏ gọn nằm ở đầu hàng (thuận tiện bấm bằng ngón cái), kế tiếp là Nhân sự, Hạn hoàn thành, Link tài liệu, và Nút xoá `Trash2` ở góc phải.

### 1.6. Quy chuẩn Box Thêm công việc mới (QuickAddBar Specification)
1. **Tự động ánh xạ Nhóm (No Team Selector)**: Bỏ hoàn toàn ô chọn Nhóm (`Product Manager`, `UX/UI Designer`, `SEO`, `Data`). Nhóm chuyên môn (`team`) được hệ thống tự động suy ra dựa trên Nhân sự được chọn (`assignee`).
2. **Phân nhóm Dự án (2 Nhóm Dự án + Dự án Đặc biệt)**:
   - **Nhóm 1 (Dự án tham gia)**: Các dự án mà nhân sự được giao việc (`assignee`) trực tiếp tham gia (theo vai trò PM, Designer, SEO, Data, Lead hoặc có công việc được giao). Nhóm này được sắp xếp ưu tiên theo **dự án có công việc được tạo gần nhất**.
   - **Nhóm 2 (Dự án khác)**: Các dự án còn lại trong hệ thống, được sắp xếp theo **thứ tự bảng chữ cái Alphabet (A-Z)**.
   - **Dự án đặc biệt "Chưa xác định (Others)"**: Luôn hiển thị ở vị trí **cuối cùng** của danh sách lựa chọn để gán cho các công việc phát sinh chưa kịp phân loại.
3. **Quy chuẩn Thời hạn Hoàn thành (Due Date & Date Picker)**:
   - **Mặc định**: Khởi tạo là ngày hiện tại (`today`).
   - **Giới hạn chọn ngày lùi (Minimum Date Bound)**: Không cho phép chọn các ngày cũ hơn ngày hiện tại quá 7 ngày (`min = today - 7 days`), vừa linh hoạt chống quên vừa ngăn ngừa sai lệch dữ liệu quá khứ.
   - **Tương tác mở Date Picker**: Bấm vào bất kỳ đâu trên ô ngày, nhãn văn bản ngày tháng `(Sun, 02 Aug 2026)` hay icon lịch đều lập tức bung mở trình chọn ngày Date Picker (sử dụng API native `showPicker()`), không bắt buộc người dùng phải click chuẩn xác vào biểu tượng lịch nhỏ.
4. **Hiển thị Ngày hạn đầy đủ (Full Date Formatting)**: Khi chọn hoặc nhập ngày hạn hoàn thành (`dueDate`), bắt buộc hiển thị xem trước thông tin đầy đủ dạng `(Sun, 02 Aug 2026)` sử dụng `formatDateWithEnDay(dueDate)`.
5. **Mức độ Ưu tiên dạng Checkbox Khẩn cấp**: Không dùng dropdown nhiều lựa chọn mức ưu tiên. Chỉ dùng checkbox duy nhất `🚨 Khẩn cấp` (Checked = `'Khẩn cấp'`, Unchecked = `'Bình thường'`).
6. **Thiết kế Nền & Khung trung tính (Clean & Neutral Styling)**:
   - Toàn hệ thống không sử dụng các ô background màu quá nổi bật hoặc tương phản mạnh gây rác thị giác.
   - Sử dụng các khung chứa trung tính, phớt xám nhẹ (`bg-[#ffffff]`, `bg-[#f9f9f9]`, `border-[#e0e0e0]`).

### 1.6.1. Quy chuẩn Nhập việc Nhanh trên Thiết bị Di động (Mobile Quick Add Specification)
1. **Mục tiêu Trải nghiệm Người dùng (Mobile-First Ergonomics)**:
   - Tối ưu hóa đặc thù cho người dùng truy cập bằng điện thoại di động: Thao tác bằng một tay dễ dàng, vùng chạm ngón tay cái rộng rãi (touch target $\ge$ 40px), không bị cuộn lệch hoặc đè bàn phím ảo.
   - Tập trung 100% vào các trường thông tin tác nghiệp cốt lõi cần thiết nhất để tạo việc ngay: **Tiêu đề công việc**, **Hạn hoàn thành**, **Dự án**, **Người phụ trách**, **Khẩn cấp**.
   - Tự động ẩn các trường cấu hình nâng cao trên mobile (chu kỳ tự động, checklist chi tiết...) để tránh làm rối mắt và cản trở luồng nhập việc nhanh.
2. **Nút Hành động Nổi Di động (Mobile Floating Action Button - FAB)**:
   - Trên màn hình thiết bị di động (`< 768px`), khi ở tab Công việc (`activeTab === 'tasks'`), hiển thị nút FAB tròn màu mận VnExpress (`bg-[#963861] text-white w-14 h-14 shadow-xl`) neo cố định ở góc dưới bên phải (`fixed bottom-6 right-5 z-40`).
   - Bấm FAB lập tức bung mở ngăn kéo nhập việc `MobileQuickAddDrawer` mà không cần người dùng phải cuộn ngược lên đầu danh sách dài.
3. **Thanh Chạm Mở Nhanh tại Đầu Danh sách (Mobile Quick Add Tap Pill)**:
   - Trên mobile, thanh nhập việc trên cùng hiển thị dạng thẻ chạm nhẹ nhàng (`Chạm để thêm công việc mới...` kèm nút `+ Thêm việc`), bấm vào là mở ngay Bottom Sheet Drawer. Giữ nguyên giao diện inline form đầy đủ cho Desktop (`>= 768px`).
4. **Ngăn kéo Đáy Trượt Nhập việc (MobileQuickAddDrawer - Bottom Sheet)**:
   - Thiết kế trượt từ đáy màn hình lên (Bottom Sheet) với tay nắm vuốt (`grab handle`), tự động focus vào ô nhập tên công việc.
   - **Chọn Hạn hoàn thành 1-chạm (Quick Date Chips)**: Cung cấp 3 nút bấm nhanh: `Hôm nay` (Mặc định), `Ngày mai`, `Ngày khác` (mở nhanh lịch native). Giúp 90% thao tác chọn hạn chỉ tốn đúng 1 chạm duy nhất.
   - **Tự động gán người phụ trách**: Mặc định là tài khoản đang đăng nhập (`currentUser`/`Tôi`), cho phép đổi nhanh chỉ với 1 thao tác.
   - **Dự án phân nhóm thông minh**: Ưu tiên hiển thị nhóm Dự án đang tham gia lên đầu.
   - **Mức độ khẩn cấp 1-chạm**: Nút chuyển đổi `🚨 Khẩn cấp` / `Bình thường` to rõ, dễ bấm.
   - **Nút gửi việc chân trang to bản**: Nút `Tạo công việc ngay` màu mận VnExpress chiếm trọn chiều ngang, bấm là tạo việc và đóng drawer tức thì.

### 1.7. Quy chuẩn Kiểm soát & Cảnh báo Task Đến hạn Trong Ngày (Daily Due Tasks Accountability Specification)
   - **Quy tắc miễn trừ khi Nghỉ phép & Ngày nghỉ/Ngày lễ**:
     - Nhân sự có lịch nghỉ phép đã được duyệt bao trùm ngày hôm nay (`startDate <= today && today <= endDate`) sẽ **tự động được miễn trừ** khỏi danh sách cảnh báo cần nhập task hôm nay (`missingMembers`).
     - **Miễn trừ vào ngày nghỉ & ngày lễ**: Vào các ngày nghỉ (Thứ Bảy, Chủ Nhật không làm bù) hoặc các ngày nghỉ lễ theo `workingTimeService`, hệ thống **tự động ẩn hoàn toàn khối cảnh báo `DailyCompletionAlert`**.
2. **Phân quyền Hiển thị Cảnh báo theo Cấp bậc (RBAC Scoped Alert)**:
   - **Admin (Quản trị viên)**: Hiển thị cảnh báo **tổng thể toàn bộ phận Sản phẩm** (PM, Designer, SEO, Data). Giúp Trưởng ban bao quát toàn diện tình trạng lên kế hoạch ngày của cả bộ phận.
   - **Manager (Quản lý sản phẩm PM)**: Hiển thị cảnh báo **toàn bộ nhân sự được khai báo chính thức trong các dự án phụ trách** (`roles.pm`, `roles.designer`, `roles.seo`, `roles.data`, `leadName`).
     - *Quy tắc phạm vi*: Chỉ tính nhân sự được khai báo trong dự án. Một số tình huống nhân sự ngoài dự án tham gia hỗ trợ một vài task sẽ **không** tính vào dự án.
   - **Executive (Chuyên viên Designer, SEO, Data)**: Hiển thị cảnh báo **với từng cá nhân**. Nếu cá nhân chưa có task nào đến hạn hôm nay và không nghỉ phép, hiển thị nhắc nhở cá nhân để chủ động cập nhật hạn chót hoặc tạo việc mới trong ngày. Nếu đang nghỉ phép, hiển thị thông báo trạng thái nghỉ phép.
3. **Cơ chế Giao diện Trực quan (`DailyCompletionAlert`)**:
   - Đặt trong cột chuẩn của trang Công việc.
   - **Tiêu đề ngắn gọn, súc tích**:
     - Admin: `Cảnh báo: {count} nhân sự chưa có task đến hạn hôm nay`
     - Manager: `Cảnh báo: {count} nhân sự chưa có task đến hạn hôm nay`
     - Executive: `Cảnh báo: Bạn chưa có task đến hạn hôm nay`
     - Loại bỏ các thành phần rườm rà: Nút "Sao chép đôn đốc", tag pill số lượng, và dòng phụ đề "Phạm vi quản lý...".
   - **Danh sách nhân sự chưa có task**:
     - Nhãn hiển thị: `Nhân sự cần nhập task đến hạn hôm nay:` (thống nhất cho cả Admin và Manager).
     - Định dạng tên: Kết hợp dạng `[Tên] [Họ]` (ví dụ: `Trung Tiêu`, `Trung Vũ`, `Vinh Ngô`, `Hiếu Nguyễn`, `Sơn Vũ`, `Tùng Trần`...) giúp phân biệt rõ ràng khi có nhiều nhân sự trùng tên gọi.
     - Sắp xếp tự động theo thứ tự bảng chữ cái ABC tiếng Việt (A-Z) ưu tiên theo Tên gọi (`firstName`), nếu trùng tên sẽ xét tiếp theo Họ (`lastName`).
     - Bấm vào tên để lọc nhanh danh sách công việc của nhân sự đó (bấm lại để hoàn tác).
   - Khi 100% nhân sự trong phạm vi đã có task đến hạn hôm nay hoặc người dùng cá nhân đã có task/nghỉ phép: Hệ thống tự động ẩn hoàn toàn thông báo để giữ màn hình tinh gọn (lược bỏ thông báo 'Kế hoạch hôm nay' theo yêu cầu).

### 1.8. Quy chuẩn Thông báo Lịch nghỉ Phép Trong Ngày & 3 Ngày làm việc Tới (DailyLeaveNotice Specification)
1. **Quy tắc Nghiệp vụ**:
   - Tự động quét và tổng hợp danh sách nghỉ phép đã duyệt (`status === 'Đã duyệt'`) của các nhân sự thuộc bộ phận Product (`Product Manager`, `UX/UI Designer`, `SEO`, `Data`).
   - Kiểm tra 2 mốc thời gian:
     - **Hôm nay**: Các nhân sự có đơn nghỉ bao trùm ngày hiện tại (`startDate <= today && today <= endDate`).
     - **3 ngày làm việc tới**: Xác định 3 ngày làm việc tiếp theo bằng `workingTimeService.getNextWorkingDays(3)` (tự động loại trừ Thứ Bảy, Chủ Nhật không làm bù và các ngày lễ quốc gia), sau đó tổng hợp nhân sự nghỉ trong 3 ngày này.
2. **Quy chuẩn Bố cục Tỷ lệ Ngang & Căn chỉnh Cân đối (Balanced Layout)**:
   - **Bố cục khi có người nghỉ**:
      - **Khi hiển thị cùng khối Cảnh báo (`DailyCompletionAlert`)**:
        - Khối Cảnh báo chiếm 7/12 (~58.3% chiều rộng).
        - Khối Lịch nghỉ phép (`DailyLeaveNotice`) chiếm 5/12 (~41.7% chiều rộng), sử dụng tông màu **hồng nhẹ VnExpress (`#963861`, nền `#fdf4f8`, viền `#f3c2d4`)**.
        - Đồng bộ chiều cao (`items-stretch`): Cả 2 khối cùng có `h-full flex flex-col`, chiều cao Header đồng nhất (`min-h-[44px]`).
        - Loại bỏ văn bản đệm thừa: Chỉ hiển thị mục có người nghỉ, tuyệt đối không hiển thị "3 ngày tới: Đủ quân số" gây rác thông tin.
      - **Khi không có các box khác (đứng một mình)**: Thu gọn thành **1 dòng duy nhất (Single-line banner)** để tiết kiệm tối đa diện tích màn hình.
   - **Bố cục khi Đủ quân số (không có ai nghỉ)**:
     - Tự động ẩn hoàn toàn khối Lịch nghỉ, không hiển thị thông báo.
3. **Quy chuẩn Biên tập Ngôn ngữ & Kiểu chữ (`EDITOR.md`)**:
   - Đưa facts quan trọng nhất lên đầu (Facts first), súc tích, trực diện, không dùng từ đệm rườm rà.
   - Tên nhân sự: Sử dụng kiểu chữ thường `font-normal` ở cả mục "Hôm nay" và "3 ngày tới" để nhất quán với khối bên trái.
   - Định dạng ngày nghỉ chuẩn hóa: `[Tên Họ] (sáng Mon, 14 Sep 2026)` hoặc `[Tên Họ] (Mon, 14 Sep 2026)` sử dụng `formatDateWithEnDay`.
   - Buổi nghỉ: Chú thích ngắn gọn `(sáng)` hoặc `(chiều)`, nghỉ trọn ngày không cần ghi thêm chữ 'cả ngày'.
   - Hiển thị:
     - Hôm nay: `[Tên Họ] (sáng)` hoặc `[Tên Họ]`
     - 3 ngày tới: `[Tên Họ] (sáng Mon, 14 Sep 2026)` hoặc `[Tên Họ] (Mon, 14 Sep 2026)`

### 1.8. Tự động Nhắc việc 08:30 Sáng & Nhắc Đóng Task 16:30 Chiều (Daily Morning & Close Task Alerts Specification)
1. **Nhắc việc 08:30 Sáng Ngày Làm việc (Daily Morning Task Alert)**:
   - **Mốc thời gian**: 08:30 sáng các ngày làm việc (workday, loại trừ Thứ 7, Chủ Nhật và ngày lễ).
   - **Đối tượng**: Toàn bộ nhân sự thuộc bộ phận Product (PM, Designer, SEO, Data).
   - **Điều kiện phát thông báo**: Chỉ nhắc khi nhân sự **chưa có bất kỳ công việc nào trong ngày hôm nay**. Nếu nhân sự đã có ít nhất 1 task (task có hạn hôm nay, task đang thực hiện `Đang làm`, task dở dang tồn từ hôm trước, hoặc task đã hoàn thành hôm nay) -> **tuyệt đối KHÔNG thông báo**.
   - **Miễn trừ**: Nhân sự có lịch nghỉ phép đã duyệt trong ngày tự động được miễn trừ hoàn toàn.
   - **Biên tập theo EDITOR.md (Facts first, súc tích)**:
     - Tiêu đề: `Nhắc việc trong ngày (08:30)`
     - Nội dung: `Bạn chưa có task đến hạn hôm nay. Vui lòng tạo việc hoặc cập nhật hạn hoàn thành.`
   - **Chống trùng lặp**: Kiểm tra cả cache ngày `vne_daily_morning_task_notif_YYYY-MM-DD` và danh sách thông báo đã tồn tại trong ngày, mỗi nhân sự chỉ nhận tối đa 1 thông báo/ngày.

2. **Nhắc Đóng Task 16:30 Chiều Ngày Làm việc (Daily Close Task Alert)**:
   - **Mốc thời gian**: Từ 16:30 trở đi các ngày làm việc (workday, loại trừ Thứ 7, Chủ Nhật và ngày lễ).
   - **Điều kiện phát thông báo**: Chỉ nhắc khi nhân sự **còn task dở dang đến hạn hôm nay hoặc quá hạn chưa đóng** (`openCount > 0`). Nếu nhân sự đã đóng/hoàn thành tất cả các task (`openCount === 0`) -> **tuyệt đối KHÔNG nhắc lại**.
   - **Miễn trừ**: Nhân sự có lịch nghỉ phép đã duyệt trong ngày được miễn trừ.
   - **Biên tập theo EDITOR.md (Facts first, súc tích)**:
     - Tiêu đề: `Đóng task trong ngày (16:30)`
     - Nội dung: `Còn {openCount} việc đến hạn hôm nay chưa đóng. Hoàn thành hoặc dời hạn trước khi kết thúc ca làm việc.`
   - **Chống trùng lặp**: Đồng bộ cache `vne_daily_close_task_notif_YYYY-MM-DD`, kiểm tra trùng lặp trên cả Web App và Chrome Extension.

### 1.9. Dòng Thông báo Nghỉ Lễ Sắp Tới (UpcomingHolidayBanner Specification)
1. **Quy chuẩn Tách Dòng Độc lập & Màu sắc Nổi bật**:
   - Tách thành 1 dòng banner độc lập đặt phía trên khối Cảnh báo tiến độ ngày & Lịch nghỉ phép.
   - Sử dụng dải màu gradient rực rỡ, mang sắc thái lễ hội bắt mắt (`bg-gradient-to-r from-[#ffe4e6] via-[#fce7f3] to-[#fef3c7] border border-[#f43f5e]/40`, icon `Sparkles` phát sáng).
2. **Quy tắc Nghiệp vụ Thời gian & Biên tập Ngôn ngữ**:
   - Phạm vi quét: Tự động quét và chỉ thông báo khi có ngày nghỉ lễ diễn ra trong vòng **5 ngày tới** (`workingTimeService.getUpcomingHolidays(5)`). Nếu không có ngày lễ nào trong 5 ngày tới, dòng này tự động ẩn hoàn toàn.
   - Tuyệt đối không hiển thị hậu tố `(5 ngày)` hay `(15 ngày)`.
   - Cấu trúc hiển thị chuẩn hóa bắt buộc:
     `Nghỉ lễ sắp tới: {Thời gian} ({Tên ngày lễ}) - {Số ngày nghỉ} ngày`
     - Ví dụ: `Nghỉ lễ sắp tới: Thu, 24 Sep 2026 (Văn hoá Việt Nam) - 1 ngày`
     - Ví dụ nhiều ngày: `Nghỉ lễ sắp tới: Thu, 30 Apr 2026 - Sun, 03 May 2026 (Ngày Chiến Thắng 30/4 & 1/5) - 4 ngày`

### 1.10. Box Thống kê Kết quả Công việc Tuần trước vào Sáng thứ Hai (MondayWeeklySummary Specification)
1. **Quy tắc Nghiệp vụ**:
   - **Thời điểm hiển thị**: Tự động hiển thị và mở rộng vào **sáng thứ Hai** hàng tuần (`new Date().getDay() === 1`) ở đầu trang Công việc (`activeTab === 'tasks'`).
   - **Khả năng mở xem lại**: Trên các ngày khác trong tuần hoặc sau khi đã đóng, cung cấp nút bấm tinh gọn `[📊 Kết quả tuần trước]` để mở lại nhanh bất kỳ lúc nào.
   - **Lưu trạng thái đóng**: Nếu người dùng bấm đóng (`X`), hệ thống lưu vết theo tuần (`vne_monday_summary_dismissed_YYYY-Www`) để tránh làm phiền trong suốt tuần làm việc đó.
2. **Cấu trúc 5 Thẻ KPI Chuẩn hóa (Image 2 Specification)**:
   - **KPI 1: TỔNG CÔNG VIỆC**: Số lượng tổng công việc trong kỳ kèm phân tích chân trang `Xong: X | Đang làm: Y | Nghẽn: Z`.
   - **KPI 2: ĐÚNG HẠN (Mục tiêu ≥85%)**: Tỷ lệ % hoàn thành đúng hạn kèm số lượng `(Đúng hạn/Tổng xong)` và thanh tiến trình màu sắc tương ứng (Xanh ≥85%, Cam ≥70%, Đỏ <70%).
   - **KPI 3: HOÀN THÀNH SAU HẠN**: Số lượng và tỷ lệ % việc hoàn thành sau ngày hạn, chú thích rõ "Bấm xong sau ngày hạn".
   - **KPI 4: ĐANG QUÁ HẠN**: Số việc quá hạn chưa hoàn thành kèm chấm đỏ nhấp nháy khi > 0.
   - **KPI 5: ĐIỂM NGHẼN**: Số việc bị nghẽn trong tuần.
3. **Phân quyền & Chuyển đổi Phạm vi**:
   - **Chuyên viên (Executive)**: Hiển thị kết quả cá nhân của chính mình.
   - **Quản lý (Manager) & Admin**: Mặc định hiển thị kết quả cá nhân ("Việc của tôi"), kèm nút chuyển đổi nhanh sang "Toàn bộ phận".
   - **Tương tác Drill-down**: Bấm vào bất kỳ thẻ KPI nào để xem ngay danh sách công việc chi tiết tương ứng bên dưới.


---

# 2. NHÓM 2: QUẢN LÝ DỰ ÁN (PROJECTS SPECIFICATION)

### 2.1. Quy chuẩn Kiến trúc Giao diện Quản lý Dự án (Drawer Architecture)
- **Chế độ xem gọn (View Mode)**: chỉ hiện thông tin đã có, dạng dòng phân cách bằng đường kẻ: Thời gian (kèm còn/quá N ngày), Mã · Thư mục, Đội ngũ (bỏ vai trò trống), Product Owner, Mô tả, Mục tiêu & KPI. Thiếu mục nào thì gộp một dòng `Còn thiếu: …` kèm link `Bổ sung`. Liên kết chỉ liệt kê đường dẫn đã có; Ghi chú ẩn form sau nút `Thêm ghi chú`. Thanh điều hướng mục và số thứ tự mục chỉ hiện khi sửa hoặc tạo mới.
- **Đóng drawer**: nút `X` ở Header, nút `Đóng` ở Footer, phím `Esc`, bấm nền mờ. Dự án đang mở không còn trong danh sách thì drawer tự đóng.
- **Single Unified Drawer**: Dùng chung một Right Sidebar Drawer (độ rộng ~60-65% màn hình) cho cả 2 thao tác: **Xem & Chỉnh sửa dự án** và **Tạo mới dự án**.
- **Tuyệt đối không dùng modal pop-up giữa màn hình** để thao tác thông tin dự án.
- **Header tinh gọn**: Bên trái là Tên dự án và biểu tượng **Lịch sử thay đổi (Audit History)**; bên phải là Mã dự án, Tag trạng thái, và nút Đóng `ESC`.
- **Footer cố định**: Thanh nút Lưu thay đổi / Tạo dự án và Hủy thao tác kèm phím tắt `Ctrl+S` / `Cmd+S`.

### 2.2. Chi tiết 4 Phần Dữ liệu Chuẩn của Dự án
Mỗi dự án được cấu trúc nhất quán theo 4 khối chức năng:

#### Phần 1: Tổng quan Dự án (Overview)
- **Tên dự án**: Tên chính thức của sản phẩm / nền tảng.
- **Mã dự án**: Mã định danh viết hoa duy nhất (Prefix `VNE-`, ví dụ: `VNE-YKIEN`, `VNE-WMS`).
- **4 Trạng thái chuẩn duy nhất**:
  1. `Chưa triển khai` (⚪ Xám trung tính)
  2. `Đang triển khai` (🔵 Xanh dương)
  3. `Tạm dừng` (🔴 Đỏ cam)
  4. `Hoàn thành` (🟢 Xanh lá)
  *(Lưu ý: Dự án sử dụng chuẩn `'Hoàn thành'`. Mọi biến thể dữ liệu cũ `'Đã hoàn thành'` đều được tự động chuẩn hóa về `'Hoàn thành'` khi tải và lưu để tránh lỗi hiển thị lệch trong form chỉnh sửa).*
- **Dự án Chiến lược (`isStrategic`)**:
  - Checkbox đánh dấu dự án cấp Toà soạn / Công ty đặc biệt quan tâm, ưu tiên nguồn lực triển khai.
  - Khi tick chọn: Hiển thị biểu tượng ngôi sao vàng ⭐ nổi bật cạnh tên dự án trên toàn hệ thống (Thẻ dự án, Drawer, Sidebar).
  - Bộ lọc dự án hỗ trợ tab lọc riêng `⭐ Chiến lược`.
- **Kế hoạch thời gian**: Ngày `Bắt đầu` và Ngày `Hoàn thành` dự kiến (`YYYY-MM-DD`).
- **Mô tả dự án**: Bối cảnh, mục tiêu nghiệp vụ và phạm vi dự án.
- **Mục tiêu & KPI**: Chỉ số định lượng cụ thể cần đạt sau khi ra mắt (Pageviews, Users, Tỷ lệ tương tác, Doanh thu...).
- **Product Owner**: Đại diện đơn vị nghiệp vụ (Ban Biên tập, Ban Nội dung, Ban Kinh doanh) phụ trách bài toán sản phẩm và nghiệm thu KPI.
- **Đội ngũ Sản phẩm (Phân vai chuyên môn 4 nhóm)**:
  - `Product Manager`: Quản lý tiến độ, viết PRD và điều phối chung.
  - `UX/UI Designer`: Thiết kế Wireframe, Prototype và UI chuẩn design system.
  - `SEO Specialist`: Tối ưu hóa cấu trúc dữ liệu on-page, keyword và traffic organic.
  - `Data Specialist`: Thiết kế tracking plan, đo lường số liệu và dashboard phân tích.

#### Phần 2: Động cơ Giai đoạn (Phases Engine) & Quy chuẩn Timeline
- **Tự động sinh nhãn thứ tự (Auto-Prefixing)**: Người dùng chỉ cần nhập nội dung giai đoạn (ví dụ: *Nghiên cứu & PRD*), hệ thống tự động gán nhãn `Giai đoạn X: [Nội dung nhiệm vụ]`.
- **Tự động sắp xếp thời gian (Chronological Auto-Sorting)**: Các giai đoạn luôn tự động sắp xếp theo ngày hạn (`dueDate`) từ gần nhất đến xa nhất. Thứ tự `Giai đoạn 1, 2, 3...` được tự động đánh số lại theo trình tự thời gian này.
- **4 Trạng thái giai đoạn**: `Chưa bắt đầu` \| `Đang triển khai` \| `Bị nghẽn` \| `Đã hoàn thành`.
- **Phân quyền thêm Giai đoạn (Phases RBAC)**:
  - Cấp **Executive** (Chuyên viên UI/UX, SEO, Data): **Không được thêm giai đoạn** (chỉ xem, hiển thị chú thích *"Chỉ Manager & Admin được thêm giai đoạn"*).
  - Cấp **Manager** (PM) và **Admin**: Toàn quyền thêm, sửa, đánh số và xoá các giai đoạn.
- **Quy chuẩn Khối "Timeline" trong Thẻ Dự án**:
  - Tiêu đề mục: Đổi thành **`Timeline`** (bỏ tiền tố "Tiến trình Timeline").
  - Tiền tố giai đoạn: **`Giai đoạn X: ` sử dụng kiểu chữ thường (`font-normal`)**, bỏ in đậm (`font-bold`) để giao diện thanh thoát, nhẹ nhàng, không gây nặng mắt.
  - **Bỏ nút Edit (bút chì) sau mỗi dòng giai đoạn**: Toàn bộ thao tác chỉnh sửa thông tin dự án và giai đoạn được thực hiện tập trung trong Project Drawer ("Chi tiết").
  - **Cột Khoảng thời gian (Duration)**: Thêm cột hiển thị số ngày giữa 2 giai đoạn (ví dụ: `24 ngày`), đặt chính giữa cột **Thời gian** và **Trạng thái** (không đặt Title cột).
    - Mốc *Bắt đầu*: Hiển thị `—`.
    - Các *Giai đoạn*: Tính khoảng cách số ngày từ mốc liền trước đến hạn của giai đoạn.
    - Mốc *Ra mắt*: Tính khoảng cách số ngày từ giai đoạn cuối cùng đến ngày ra mắt.
  - Căn chỉnh thẳng hàng đồng bộ các cột:
    - Cột tên mốc/giai đoạn: `min-w-0 flex-1`
    - Cột thời gian: Cố định `w-32 font-ui text-[11px] text-[#5f5f5f]`
    - Cột khoảng thời gian (Duration): Cố định `w-24 text-center font-ui text-[11px] text-[#5f5f5f]`
    - Cột trạng thái: Khung `w-32` chứa thẻ trạng thái `w-28 text-center text-[11px] font-ui font-medium rounded-[4px] border` căn giữa đồng nhất.
  - Tag mốc hoàn thành: Đổi từ `"Mốc ra mắt:"` / `"Ra mắt"` thành **`Hoàn thành:`** và badge **`Hoàn thành`** để nhất quán trong ngoài với 4 trạng thái chuẩn của hệ thống.

#### Phần 3: Hệ thống Liên kết Dự án (Project Links)
- **6 Liên kết mặc định**:
  1. `Order Tech`: Ticket yêu cầu kỹ thuật / Jira / IT Helpdesk.
  2. `Chat Group`: Kênh trao đổi trực tuyến (Lark / Zalo / Slack / Telegram).
  3. `Dashboard`: Bảng theo dõi số liệu đo lường (Looker Studio / Metabase / GA4).
  4. `Report`: Báo cáo tổng kết, nghiệm thu (Google Sheets / Docs / Slides).
  5. `Beta`: Đường dẫn môi trường chạy thử nghiệm nội bộ (Staging).
  6. `Production`: Đường dẫn sản phẩm chạy chính thức trên VnExpress.
- **Liên kết bổ sung (Custom Links)**: Tự do thêm không giới hạn liên kết với Tiêu đề và URL tùy biến.
- **Quy chuẩn Lưu trữ & Xóa Liên kết (Link Persistence & Clearing)**:
  - Đồng bộ hóa 2 chiều tuyệt đối giữa thuộc tính cấp cao (`linkOrderTech`, `linkChat`,...) và đối tượng gom nhóm `links`.
  - Nút bấm `X` 1-click cạnh từng ô nhập liệu trong chế độ Chỉnh sửa liên kết cho phép xóa trắng nhanh đường dẫn.
  - Khi người dùng xóa liên kết, hệ thống gửi `null` về Supabase để xóa sạch dữ liệu trên cơ sở dữ liệu và LocalStorage, tuyệt đối không phục hồi lại liên kết cũ.
  - Tự động ghi nhận nhật ký kiểm toán (Audit History Log) chi tiết khi liên kết được thêm mới, cập nhật hoặc xóa bỏ.

#### Phần 4: Ghi chú Dự án (Project Notes)
- Dùng lưu vết các biên bản cuộc họp, thỏa thuận nhanh, quyết định kỹ thuật:
  - `Người ghi chú`: Cố định là tài khoản đang đăng nhập (`currentActorName`), hiển thị dạng read-only, tuyệt đối không cho phép chọn người khác.
  - `Nội dung`: Nội dung chi tiết của ghi chú.
  - `Thời gian`: Hệ thống tự động ghi nhận ngày giờ tạo.

#### Phần 5: Sườn Checklist 34 Tiêu chuẩn Dự án (Project Checklist — Product Management)
Cung cấp bộ khung sườn tiêu chuẩn hóa 5 giai đoạn cho toàn bộ team triển khai bám theo từ lúc khởi sự đến sau khi ra mắt:
1. **Giai đoạn 1 — Trước khi bắt đầu (7 tiêu chuẩn)**:
   - Vấn đề thật của độc giả & lý do cần làm bây giờ.
   - Nhóm độc giả phục vụ (OV, DO hay cả hai).
   - Chỉ số đo thành công, baseline hiện tại & mục tiêu năm.
   - Số lượng giai đoạn và mốc dự kiến từng giai đoạn.
   - Xác định Product Owner duy nhất chịu trách nhiệm từ đầu đến cuối.
   - Kênh và quyết định phê duyệt chính thức (họp BBT, email...).
   - Kế hoạch triển khai chi tiết: ai làm gì, phụ thuộc ai, rủi ro lớn nhất về thời gian.
2. **Giai đoạn 2 — Thiết kế & Chuyển giao (7 tiêu chuẩn)**:
   - Đủ màn hình, đủ trạng thái (empty, loading, error) trên Desktop, Mobile Web/App.
   - Tài liệu logic luồng người dùng (INPUT - PROCESS - OUTPUT).
   - Chốt zone vị trí quảng cáo (trải nghiệm đọc vs tối ưu doanh thu).
   - Spec tracking chi tiết (event gì, trigger khi nào, chuẩn đặt tên ITM/ADP).
   - Yêu cầu SEO đầy đủ (cấu trúc URL, meta, schema, canonical, sitemap).
   - Pháp lý, bản quyền, phối hợp Ban Trị sự / Kế toán / Nhân sự.
   - Nguồn dữ liệu đầu vào & nhu cầu CMS/tool nhập liệu riêng cho Tòa soạn.
3. **Giai đoạn 3 — Sản phẩm BETA (8 tiêu chuẩn)**:
   - Giải pháp nhập liệu/vận hành trên CMS Editor & App Editor.
   - Ý kiến thống nhất với Tổng thư ký tòa soạn về vị trí trên Trang chủ.
   - Cấu hình menu, folder, widget trên desktop & mobile web.
   - Mobile app push, category ID & deep link tương ứng.
   - Kiểm thử đa trình duyệt (Chrome, Safari) & thiết bị thực tế (iOS, Android).
   - Chuẩn tốc độ Core Web Vitals (LCP < 2.5s, CLS < 0.1, INP < 200ms).
   - Kiểm tra tracking dữ liệu thực tế trên staging.
   - Kế hoạch rollback khi có sự cố nghiêm trọng sau release.
4. **Giai đoạn 4 — Chuẩn bị Release (8 tiêu chuẩn)**:
   - Ấn định ngày giờ release & xác nhận sẵn sàng từ Tech, Tòa soạn, QC.
   - Dự trù thời gian test sau release & nhân sự trực tiếp nghiệm thu.
   - **Quy tắc bất biến: Tuyệt đối không release vào cuối tuần hoặc sau 15:00 các ngày trong tuần**.
   - Form tiếp nhận phản hồi / báo lỗi từ Tòa soạn và độc giả.
   - Product Owner duyệt lần cuối (sign-off) trên beta/staging.
   - Thông báo kế hoạch release tới BBT, BLĐ, Ban Trị sự, TKTS, Vận hành SD.
   - Chuẩn bị tài liệu truyền thông, ảnh chụp, What's New trên App Store/Google Play.
   - Dashboard đo lường (VnExpress Analytics / PowerBI / SIS) sẵn sàng.
5. **Giai đoạn 5 — Ra mắt (4 tiêu chuẩn)**:
   - Thông báo / bài viết / banner giới thiệu tính năng tới độc giả.
   - Theo dõi dữ liệu real-time trong 48h đầu sau go-live (lượng truy cập, lỗi error rate).
   - Lịch báo cáo hiệu quả định kỳ (sau 3 ngày, 1 tuần, 1 tháng).
   - Họp / gửi email đánh giá rút kinh nghiệm (Post-mortem / Retrospective).

- **Trạng thái & Tương tác**:
  - `status`: `'pending'` (chưa làm) \| `'completed'` (đã xong, dấu tích xanh) \| `'skipped'` (bỏ qua / không áp dụng, chữ gạch ngang mờ).
  - Tự động hiển thị thanh tiến độ tuân thủ tiêu chuẩn: `% hoàn thành` dựa trên số lượng hoàn thành / (tổng - bỏ qua).
- **Tích hợp Tác nghiệp**:
  - Xem và cập nhật tổng thể trong Section **`5: Checklist`** của `ProjectDetailsDrawer`, hỗ trợ thanh 5 menu điều hướng nhanh (Tổng quan, Giai đoạn, Liên kết, Ghi chú, Checklist) được pin cố định dưới tên dự án.
  - Nút **`Checklist (xx/yy)`** trên thanh `QuickAddBar`: Mở nhanh modal `ProjectChecklistModal` để tra cứu và 1-click gán nội dung tiêu chuẩn làm tiêu đề công việc.
- **Tổ chức Database Supabase**:
  - Cột `checklist JSONB DEFAULT '[]'::jsonb` trong bảng `projects`.

### 2.3. Nhật ký Thay đổi Dự án (Audit History Log)
- Ghi lại vết mọi lần thay đổi thông tin dự án gồm: Trường dữ liệu thay đổi, Giá trị cũ, Giá trị mới, Người thực hiện, và Thời gian thực hiện.
- Truy cập bằng icon Lịch sử tại Header của Drawer chi tiết dự án.

### 2.4. Danh mục 17 Dự án Chính thức Ban Sản phẩm - Công nghệ

| STT | Tên Dự án | Mã Dự án | Người phụ trách chính | Mô tả / Phạm vi |
|---|---|---|---|---|
| 1 | Ý kiến | VNE-YKIEN | Trần Huy Anh, Nguyễn Hải Đạt | Chuyên mục Ý kiến độc giả - Quản lý, kiểm duyệt và đề xuất bài viết phân tích đa chiều. |
| 2 | Spam Vote Event | VNE-SPAMVOTE | Nguyễn Trung Hiếu, Tiêu Đình Trung | Hệ thống lọc và phát hiện gian lận bình chọn (Spam Vote) cho các sự kiện bình chọn lớn. |
| 3 | Thế giới | VNE-THEGIOI | Nguyễn Trung Hiếu, Tiêu Đình Trung | Nâng cấp trải nghiệm trang chuyên mục Thế giới, hiển thị bản đồ xung đột và tin nhanh quốc tế. |
| 4 | Sáng kiến khoa học 2026 | VNE-SKKH26 | Nguyễn Trung Hiếu, Nguyễn Hải Đạt | Trang thông tin và cổng nộp bài dự thi Cuộc thi Sáng kiến Khoa học 2026. |
| 5 | Tech Awards 2026 | VNE-TECH26 | Nguyễn Trung Hiếu, Tiêu Đình Trung | Giải thưởng Sản phẩm Công nghệ Xuất sắc Tech Awards 2026 - Cổng bình chọn & Đánh giá của Chuyên gia. |
| 6 | AI4VN 2026 | VNE-AI4VN26 | Nguyễn Trung Hiếu, Nguyễn Hải Đạt | Ngày hội Trí tuệ nhân tạo Việt Nam (AI4VN 2026) - Triển lãm, Hội thảo & Kết nối Doanh nghiệp. |
| 7 | Overseas | VNE-OVERSEAS | Nguyễn Trung Hiếu | Nền tảng truyền thông và kết nối cộng đồng người Việt tại nước ngoài. |
| 8 | Du lịch | VNE-DULICH | Nguyễn Trung Hiếu, Tiêu Đình Trung, Vũ Hữu Trung | Chuyên mục Du lịch - Gợi ý hành trình, cẩm nang du lịch thông minh và đặt tour kết nối. |
| 9 | AskVnE | VNE-ASKVNE | Nguyễn Trung Hiếu, Nguyễn Hữu Nam | Hỏi đáp cùng chuyên gia AskVnE - Giải đáp thắc mắc Sức khỏe, Pháp luật, Đời sống. |
| 10 | Car Awards 2026 | VNE-CAR26 | Nguyễn Trung Hiếu, Nguyễn Hữu Nam | Chương trình Bình chọn Ô tô của năm (Car Awards 2026) - Bảng chấm điểm & So sánh thông số xe. |
| 11 | Vietnam iContent 2026 | VNE-ICONTENT26 | Nguyễn Trung Hiếu, Nguyễn Hải Đạt | Ngày hội Sáng tạo Nội dung Số Việt Nam (Vietnam iContent Awards 2026). |
| 12 | ASEAN Cup 2026 | VNE-ASEAN26 | Trần Huy Anh, Vũ Ngọc Sơn, Vũ Hữu Trung | Trang tin chuyên đề Giải vô địch Bóng đá Đông Nam Á ASEAN Cup 2026 - Lịch thi đấu & Video Highlight. |
| 13 | vneGO | VNE-VNEGO | Đặng Tiến Ngọc, Vũ Ngọc Sơn | Ứng dụng & Dịch vụ di chuyển vneGO - Đặt vé, cập nhật giao thông và lộ trình du lịch. |
| 14 | Newsletters | VNE-NEWSLETTER | Đặng Tiến Ngọc, Trần Bình Minh | Hệ thống Bản tin tin tức (Newsletter) đăng ký nhận qua Email cá nhân hóa theo chủ đề yêu thích. |
| 15 | Work Management System (WMS) | VNE-WMS | Trần Huy Anh, Trần Duy Tùng | Hệ thống Quản lý Công việc & Tiến độ Dự án nội bộ Ban Sản phẩm - Công nghệ VnExpress. |
| 16 | KPI System | VNE-KPI | Đặng Tiến Ngọc, Trần Duy Tùng | Hệ thống Đánh giá & Theo dõi Chỉ số Hiệu suất Công việc (KPI) cho cán bộ nhân viên. |
| 17 | Cá nhân hoá (Personalization) | VNE-PERSONALIZE | Đặng Tiến Ngọc | Trình gợi ý bài viết thông minh (Recommendation Engine) cá nhân hóa trang chủ theo hành vi đọc. |
| 18 | Chưa xác định (Others) | VNE-OTHERS | Toàn ban | Dự án mặc định dành cho các công việc phát sinh tự do chưa được phân loại vào dự án cụ thể. |

---

# 3. NHÓM 3: QUẢN LÝ NHÂN SỰ & PHÂN VAI (MEMBERS & ROLES SPECIFICATION)

### 3.1. Quy tắc Ánh xạ Nhóm Chuyên môn (Team Mapping)
- **Quản lý sản phẩm** ➔ Nhóm: `Product Manager`
- **Thiết kế** ➔ Nhóm: `UX/UI Designer`
- **SEO** ➔ Nhóm: `SEO`
- **Dữ liệu** ➔ Nhóm: `Data`

---

### 3.2. Danh sách Nhân sự Nhóm 1: Ban Sản phẩm - Công nghệ (12 Nhân sự)

| Danh xưng | Họ tên | Họ | Tên | Tài khoản | Vùng | Ban | Chức vụ | Nhóm chuyên môn | IP Phone | Email | Gmail | Ngày vào |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Anh | Trần Huy Anh | Trần | Anh | huyanh | Hà Nội | Sản phẩm - Công nghệ | Quản lý sản phẩm | Product Manager | 4847 | huyanh@vnexpress.net | tranhuyanh@gmail.com | 17/02/2014 |
| Anh | Ngô Quang Vinh | Ngô | Vinh | quangvinh | Hà Nội | Sản phẩm - Công nghệ | Dữ liệu | Data | 4887 | quangvinh@vnexpress.net | vinhnq.neu@gmail.com | 02/12/2023 |
| Anh | Nguyễn Trung Hiếu | Nguyễn | Hiếu | nguyenhieu | Hà Nội | Sản phẩm - Công nghệ | Quản lý sản phẩm | Product Manager | 4887 | nguyenhieu@vnexpress.net | hieunt.fo@gmail.com | |
| Anh | Đặng Tiến Ngọc | Đặng | Ngọc | tienngoc | Hà Nội | Sản phẩm - Công nghệ | Quản lý sản phẩm | Product Manager | 4581 | tienngoc@vnexpress.net | ngocdt.design@gmail.com | |
| Anh | Trần Duy Tùng | Trần | Tùng | duytung | Hà Nội | Sản phẩm - Công nghệ | Thiết kế | UX/UI Designer | 4887 | duytung@vnexpress.net | duytung.tran0810@gmail.com | 16/10/2017 |
| Anh | Trần Bình Minh | Trần | Minh | binhminh | Hà Nội | Sản phẩm - Công nghệ | Thiết kế | UX/UI Designer | 4851 | binhminh@vnexpress.net | tbminh.0803@gmail.com | 16/11/2020 |
| Anh | Tiêu Đình Trung | Tiêu | Trung | dinhtrung | TP HCM | Sản phẩm - Công nghệ | Thiết kế | UX/UI Designer | | dinhtrung@vnexpress.net | tieudinhtrung@gmail.com | 15/03/2012 |
| Anh | Vũ Ngọc Sơn | Vũ | Sơn | ngocson | Hà Nội | Sản phẩm - Công nghệ | Thiết kế | UX/UI Designer | 4597 | ngocson@vnexpress.net | thienkhoiart@gmail.com | 18/03/2019 |
| Anh | Nguyễn Hữu Nam | Nguyễn | Nam | huunam | Hà Nội | Sản phẩm - Công nghệ | Thiết kế | UX/UI Designer | 4597 | huunam@vnexpress.net | namnhfo@gmail.com | 02/03/2020 |
| Anh | Nguyễn Hải Đạt | Nguyễn | Đạt | haidat | Hà Nội | Sản phẩm - Công nghệ | Thiết kế | UX/UI Designer | 4597 | haidat@vnexpress.net | datnguyenhai2511@gmail.com | 01/06/2021 |
| Anh | Vũ Hữu Trung | Vũ | Trung | huutrung | Hà Nội | Sản phẩm - Công nghệ | SEO | SEO | 4851 | huutrung@vnexpress.net | trungvh23@gmail.com | 18/05/2020 |
| Anh | Phương Văn Tiến | Phương | Tiến | vantien | Hà Nội | Sản phẩm - Công nghệ | SEO | SEO | 4847 | vantien@vnexpress.net | tienphuong111294@gmail.com | 05/04/2021 |

---

### 3.3. Danh sách Nhân sự Nhóm 2: Stakeholders - Ban Biên tập & Lãnh đạo các Ban (38 Nhân sự)

| Danh xưng | Họ tên | Họ | Tên | Tài khoản | Vùng | Ban | Chức vụ | IP Phone | Email | Gmail |
|---|---|---|---|---|---|---|---|---|---|---|
| Anh | Phạm Văn Hiếu | Phạm | Hiếu | phamhieu | Hà Nội | BBT | TBT | 4501 | phamhieu@vnexpress.net | haiduyld2010@gmail.com |
| Chị | Thang Bích Liên | Thang | Liên | bichlien | TP HCM | BBT | Trưởng VP TP HCM | 8500 | bichlien@vnexpress.net | bichlienvne@gmail.com |
| Chị | Nguyễn Thị Thanh Hải | Nguyễn | Hải | nguyenhai | TP HCM | BBT | P. TBT | 8510 | nguyenhai@vnexpress.net | nguyenhaivne@gmail.com |
| Chị | Nguyễn Thu Hương | Nguyễn | Hương | huongnguyen | Hà Nội | BBT | P. TBT | 4525 | huongnguyen@vnexpress.net | linhhuong79@gmail.com |
| Chị | Nguyễn Thị Thanh Huyền | Nguyễn | Huyền | thanhhuyen | Hà Nội | BBT | SD | 4512 | thanhhuyen@vnexpress.net | thanh.huyen.vne@gmail.com |
| Anh | Phạm Trọng Nghiệp | Phạm | Nghiệp | trongnghiep | Hà Nội | BBT | Uỷ viên BBT | 4518 | trongnghiep@vnexpress.net | trongnghiep180@gmail.com |
| Chị | Bùi Thanh Vân | Bùi | Vân | thanhvan | Hà Nội | BBT | SD | 4530 | thanhvan@vnexpress.net | thanhvan.vne@gmail.com |
| Chị | Phan Vũ Thùy Trang | Phan | Trang | thuytrang | Hà Nội | BBT | SD | 4543 | thuytrang@vnexpress.net | phanvttrang@gmail.com |
| Anh | Phạm An Nhơn | Phạm | Nhơn | annhon | TP HCM | BBT | SD | 8506 | annhon@vnexpress.net | nhonvne@gmail.com |
| Anh | Nhiêu Kiến Huy | Nhiêu | Huy | kienhuy | TP HCM | BBT | SD | 8525 | kienhuy@vnexpress.net | nhieuhuy@gmail.com |
| Anh | Phạm Trần Lê | Phạm | Lê | tranle | Hà Nội | BBT | P. TBT | 4514 | tranle@vnexpress.net | |
| Chị | Nguyễn Như Trang | Nguyễn | Trang | nhutrang | Hà Nội | Thời sự Hà Nội | Trưởng ban | 4552 | nhutrang@vnexpress.net | trangvne@gmail.com |
| Chị | Hoàng Thị Thùy | Hoàng | Thùy | hoangthuy | Hà Nội | Thời sự Hà Nội | Phó ban | 4536 | hoangthuy@vnexpress.net | hoangthuyvnexpress@gmail.com |
| Anh | Nguyễn Trung Hiếu | Nguyễn | Hiếu | trunghieu | TP HCM | Thời sự TP HCM | Trưởng ban | 8503 | trunghieu@vnexpress.net | hieu.dinhquan@gmail.com |
| Anh | Nguyễn Hữu Công | Nguyễn | Công | huucong | TP HCM | Thời sự TP HCM | Phó ban | 8593 | huucong@vnexpress.net | huucongnguyen@gmail.com |
| Chị | Phạm Thanh Nga | Phạm | Nga | thanhnga | Hà Nội | Pháp luật | Trưởng ban | 4531 | thanhnga@vnexpress.net | khoai3002@gmail.com |
| Chị | Vũ Thị Mai | Vũ | Mai | tuyetmai | TP HCM | Pháp luật | Phó ban | 8550 | tuyetmai@vnexpress.net | vumaivne@gmail.com |
| Chị | Lê Thị Thanh Lan | Lê | Lan | thanhlan | Hà Nội | Kinh doanh | Trưởng ban | 4549 | thanhlan@vnexpress.net | thanhthanhlan@gmail.com |
| Anh | Nguyễn Bảo Thành | Nguyễn | Thành | baothanh | Hà Nội | Thế giới | Trưởng ban | 4542 | baothanh@vnexpress.net | baothanhmsa@gmail.com |
| Chị | Lưu Thị Thu Hà | Lưu | Hà | luuha | Hà Nội | Góc nhìn | Trưởng ban | 4577 | luuha@vnexpress.net | thuhavne@gmail.com |
| Chị | Vũ Thị Lan Anh | Vũ | Anh | anhlan | Hà Nội | Giáo dục | Trưởng ban | 4547 | anhlan@vnexpress.net | lananh1102@gmail.com |
| Chị | Lâm Thị Bích Ngọc | Lâm | Ngọc | bichngoc | Hà Nội | Khoa học công nghệ | Phó ban | 4534 | bichngoc@vnexpress.net | bichngocvne@gmail.com |
| Chị | Phạm Phương Thúy | Phạm | Thúy | phuongthuy | Hà Nội | Khoa học công nghệ | Trưởng ban | 4537 | phuongthuy@vnexpress.net | peevethuy@gmail.com |
| Anh | Lê Doãn Mạnh | Lê | Mạnh | doanmanh | Hà Nội | Thể thao | Trưởng ban | 4527 | doanmanh@vnexpress.net | doanmanhvne@gmail.com |
| Anh | Lương Tân Hương | Lương | Hương | tanhuong | Hà Nội | Đời sống | Trưởng ban | 4516 | tanhuong@vnexpress.net | luongtanhuong@gmail.com |
| Chị | Vũ Thuý Vi | Vũ | Vi | vuvi | TP HCM | English | Trưởng ban | 8854 | vuvi@vnexpress.net | thuyvi.vtv@gmail.com |
| Chị | Thái Thị Thái Vân | Thái | Vân | vanthai | Hà Nội | English | Phó ban | 4520 | vanthai@vnexpress.net | |
| Anh | Phạm Đức Huy | Phạm | Huy | duchuy | Hà Nội | Xe | Trưởng ban | 4515 | duchuy@vnexpress.net | huyphamduc206@gmail.com |
| Chị | Dương Thanh Vân | Dương | Vân | duongvan | TP HCM | Giải trí | Trưởng ban | 8512 | duongvan@vnexpress.net | mayxanhnuisap@gmail.com |
| Chị | Lê Thị Hoàng Anh | Lê | Anh | hoanganh | Hà Nội | Giải trí | Phó ban | 4524 | hoanganh@vnexpress.net | |
| Chị | Nguỵ Xuân Tuyền | Nguỵ | Tuyền | xuantuyen | TP HCM | Sức khoẻ | Trưởng ban | 8515 | xuantuyen@vnexpress.net | xuantuyenvne@gmail.com |
| Anh | Vũ Thanh Bình | Vũ | Bình | vubinh | TP HCM | Cộng đồng | Trưởng ban | 8551 | vubinh@vnexpress.net | vuthanhbinhtuoitre@gmail.com |
| Chị | Nguyễn Thùy Ngân | Nguyễn | Ngân | thuyngan | TP HCM | Podcasts | Trưởng ban | 8511 | thuyngan@vnexpress.net | nganlee7635@gmail.com |
| Chị | Lê Thị Thanh Huyền | Lê | Huyền | lehuyen | TP HCM | Video | Trưởng ban | | lehuyen@vnexpress.net | lethanhhuyen149@gmail.com |
| Chị | Thu Hằng | Thu | Hằng | hangthu | TP HCM | Spotlight | Trưởng ban | 8509 | hangthu@vnexpress.net | thuhang.bc95@gmail.com |
| Chị | Dương Phương Thảo | Dương | Thảo | phuongthao | Hà Nội | VBrand | Trưởng ban | 4533 | phuongthao@vnexpress.net | |
| Anh | Phạm Ngọc Thành | Phạm | Thành | ngocthanh | Hà Nội | Ảnh | Trưởng ban | | ngocthanh@vnexpress.net | |
| Anh | Bùi Văn Đông | Bùi | Đông | buidong | Hà Nội | Cộng đồng | Phó ban | 4509 | buidong@vnexpress.net | dongbm29@gmail.com |

---

### 3.4. Quy chuẩn Xác thực, Bảo mật Mật khẩu & Quản lý Tài khoản (Authentication & Security Specification)
1. **Lớp Xác thực Đăng nhập (Authentication Layer)**:
   - Áp dụng cho nhân sự thuộc **Ban Sản phẩm - Công nghệ (Nhóm Product)**.
   - Định danh đăng nhập: Sử dụng trường `username` (ví dụ: `tienngoc`, `huyanh`, `duytung`, `quangvinh`, `binhminh`, `dinhtrung`, `ngocson`, `huunam`, `haidat`, `huutrung`, `vantien`, `nguyenhieu`).
   - **Tuyệt đối không hiển thị mật khẩu mặc định hoặc gợi ý mật khẩu**: Giao diện đăng nhập (`LoginView`) không hiển thị thông tin mật khẩu mặc định, không hiển thị chip danh sách gợi ý 12 nhân sự. Người dùng chủ động nhập username và mật khẩu.
2. **Cơ chế Mã hoá Mật khẩu Một chiều (One-Way Password Hashing)**:
   - Mật khẩu lưu trữ trong cơ sở dữ liệu (`member_credentials`) và cache trình duyệt bắt buộc mã hóa một chiều chuẩn **SHA-256 kèm chuỗi Salt hệ thống bí mật** (`vne_wms_secure_salt_2026_`).
   - Tuyệt đối không lưu trữ, không truyền tải và không để lộ mật khẩu dạng Plaintext trên Supabase và LocalStorage.
   - Hỗ trợ cơ chế tự động nâng cấp mã hóa (Auto Hash Migration): Khi tài khoản đăng nhập thành công với mật khẩu cũ, hệ thống tự động băm mã SHA-256 và ghi đè cập nhật vào cơ sở dữ liệu.
3. **Bắt buộc Đổi Mật khẩu Mới khi Đăng nhập (Mandatory Password Change Enforcement)**:
   - **Tự động đăng xuất tài khoản chưa đổi mật khẩu**: Hệ thống tự động kiểm tra và đăng xuất mọi tài khoản đang dùng mật khẩu mặc định, yêu cầu đăng nhập lại.
   - **Hộp thoại cưỡng chế đổi mật khẩu (`ForceChangePasswordModal`)**: Khi người dùng đăng nhập bằng mật khẩu mặc định (hoặc tài khoản vừa được Admin reset), hệ thống chặn truy cập và hiển thị modal bắt buộc thiết lập mật khẩu mới (tối thiểu 6 ký tự, xác nhận trùng khớp, không được trùng mật khẩu mặc định). Người dùng không thể tắt modal nếu chưa đổi mật khẩu hoặc bấm Đăng xuất.
   - Sau khi cập nhật mật khẩu mới thành công, cờ `is_default_password` chuyển sang `false` và người dùng được chuyển vào hệ thống làm việc bình thường.
4. **Quản lý Hồ sơ & Tự đổi Mật khẩu (Profile & Change Password)**:
   - Truy cập qua Avatar/Profile Menu trên Header thanh điều hướng.
   - Thông tin cá nhân hiển thị dạng chỉ đọc (Read-only) bảo đảm tính toàn vẹn dữ liệu SSOT.
   - Hỗ trợ đổi mật khẩu chủ động: Yêu cầu mật khẩu hiện tại chính xác, mật khẩu mới tối thiểu 6 ký tự.
5. **Cơ chế Đăng xuất (Logout)**:
   - Xóa phiên làm việc hiện tại (`vne_auth_user`), đưa người dùng quay lại màn hình đăng nhập an toàn.

---

### 3.5. Quy chuẩn Mặt phẳng chung (Unified Workspace) & Bộ chuyển đổi Góc nhìn theo Tài khoản (Perspective Switcher)
1. **Triết lý Mặt phẳng chung (Unified Transparent Workspace)**:
   - Toàn bộ Ban Sản phẩm - Công nghệ (12 nhân sự) cùng làm việc trên một không gian chung minh bạch, không phân mảnh, không cô lập dữ liệu. Mọi thành viên đều có thể nhìn thấy công việc và dự án của nhau.
   - Khi đăng nhập vào hệ thống, chế độ xem mặc định luôn là **Toàn ban (Xem tất cả 32 công việc & 17 dự án)**.
   - Tuyệt đối không tự động khóa hoặc lọc cứng chỉ hiển thị việc riêng của người đăng nhập ngay khi vào ứng dụng.
2. **Nhận diện Việc của Tôi trên Mặt phẳng chung**:
   - Dù đang xem Toàn ban hay xem bất kỳ góc nhìn nào, công việc của tài khoản đang đăng nhập (`currentAuthUser`) luôn được nhận diện trực quan:
     - Dải viền trái màu mận VnExpress `#963861`: `border-l-4 border-l-[#963861]`
     - Nền phớt nhẹ nhận diện: `bg-[#fffbfd]`
     - Phần nhân sự (`assignee`): Tên người phụ trách đổi sang màu mận `#963861 font-semibold` kèm chip `Tôi` nhỏ gọn (`bg-[#963861]/10 text-[#963861] font-bold px-1.5 py-0.2 rounded-full`).
3. **Phân chia theo Tài khoản để Xem nhanh (Perspective Switcher & Quick Navigation)**:
   - **Trên thanh Header**: Luôn hiển thị đồng thời cả **Bộ chọn góc nhìn (`AccountSwitcher`)** và **User Profile Menu (`currentAuthUser`)**.
   - Bộ chọn góc nhìn trên Header hỗ trợ chuyển đổi 1-click giữa:
     - `🌐 Toàn ban (Xem tất cả)`: Mặt phẳng chung xem toàn bộ 32 công việc & 17 dự án của phòng.
     - `⭐ Việc của tôi (${user.name})`: Lọc nhanh danh sách công việc do người dùng phụ trách.
     - `👥 Xem theo đồng nghiệp (12 nhân sự)`: Cho phép chọn bất kỳ đồng nghiệp nào để xem ngay công việc & dự án của người đó (rất tiện khi họp giao ban, standup, trao đổi liên chuyên môn).
   - **Thanh điều khiển góc nhìn nhanh (Perspective Control Bar) ở đầu trang Công việc & Dự án**:
     - Cho phép chuyển đổi 1-chạm: `[ 🌐 Toàn ban ]`, `[ ⭐ Việc của tôi ]`, `[ 📁 Dự án của tôi ]`.
     - Khi đang xem theo một nhân sự: Hiển thị thanh trạng thái tinh gọn, thông tin số lượng việc/dự án đang làm, kèm nút `✕ Quay lại Toàn ban`.

---

# 4. NHÓM 4: TÍNH NĂNG HỆ THỐNG (FEATURES SPECIFICATION)

### 4.1. Tính năng Tìm kiếm & Bộ lọc (Search & Filtering)

#### A. Tìm kiếm & Lọc Công việc (Tasks Filter Bar)
- **Thanh tìm kiếm tức thì**: Lọc theo từ khóa trong tiêu đề công việc, tên người phụ trách (`assignee`), tên dự án (`projectName`) và nội dung ghi chú (`notes`).
- **Bộ lọc đa chiều đồng thời**:
  - `Dự án`: Lọc theo từng dự án cụ thể hoặc hiển thị "Tất cả dự án".
  - `Nhóm chuyên môn (Team)`: Lọc theo Product Manager, UX/UI Designer, SEO, Data.
  - `Độ ưu tiên (Priority)`: Lọc theo Cao, Trung bình, Thấp.
  - `Trạng thái (Status)`: Lọc theo Cần làm, Đang làm, Hoàn thành.
- **Nút xóa nhanh bộ lọc (Clear Filters)**: Hiển thị khi có bộ lọc đang kích hoạt để đưa về trạng thái xem mặc định chỉ với 1 click.

#### B. Tìm kiếm & Lọc Dự án (Projects Filter)
- Ô tìm kiếm nhanh theo Tên dự án, Mã dự án (`VNE-XXX`), hoặc Tên người phụ trách chính.
- Lọc theo 4 trạng thái dự án: Đang triển khai, Chuẩn bị ra mắt, Tạm dừng, Đã hoàn thành.
- Chế độ chuyển đổi phạm vi dự án: `⭐ Dự án của tôi` vs `Tất cả dự án`.

#### C. Tìm kiếm & Lọc Nhân sự (Members Search)
- Tìm kiếm tức thì theo: Tên, Chức vụ, Phòng ban, Tên đăng nhập (username), IP Phone, hoặc Email.
- Chuyển đổi tab nhóm: `Nhóm Product (12)` và `Nhóm Stakeholder (38)`.
- Bộ lọc theo Vùng (Hà Nội, TP HCM) và lọc theo Nhóm chuyên môn đối với nhóm Product.

---

### 4.2. Tính năng Tạo mới (Creation Workflows)

#### A. Tạo mới Công việc Nhanh (Quick Add Bar)
- **Vị trí**: Nằm ngay đầu danh sách công việc, thiết kế 1 dòng tinh gọn, không mở modal che khuất màn hình.
- **Thao tác**:
  - Nhập tiêu đề công việc vào ô văn bản.
  - Chọn nhanh Dự án, Nhóm chuyên môn, Người nhận việc, Độ ưu tiên, Ngày hạn trực tiếp trên các dropdown nhỏ gọn cạnh ô nhập.
  - Nhấn phím `Enter` hoặc click nút `Thêm việc` để tạo tức thì.
- **Cơ chế điền sẵn thông minh (Smart Defaults)**:
  - Tự động điền `Assignee` theo tài khoản thành viên đang đăng nhập.
  - Tự động điền `Team` theo nhóm chuyên môn của thành viên đó.
  - Tự động điền `DueDate` mặc định (ngày hôm nay).
  - Tự động tạo bản ghi khởi tạo (Creation Log) trong lịch sử công việc.

#### B. Tạo mới Dự án (New Project Drawer)
- **Thực hiện hoàn toàn trên Right Sidebar Drawer** (tuyệt đối không dùng modal trung tâm).
- Nhập đầy đủ 4 phần:
  - Tổng quan: Tên dự án, Mã dự án (viết hoa), Thời gian bắt đầu - kết thúc, Trạng thái, Mô tả, Mục tiêu & KPI, Product Owner, và chọn 4 thành viên cho 4 vai trò (PM, Designer, SEO, Data).
  - Các giai đoạn dự kiến (hệ thống tự động sắp xếp theo hạn).
  - Các đường link tài liệu vận hành ban đầu.
  - Ghi chú khởi tạo dự án.
- Phím tắt `Ctrl+S` / `Cmd+S` lưu nhanh dự án mới.

#### C. Tạo mới Nhân sự (New Member Modal)
- Nút "Thêm nhân sự" tại màn hình Quản lý Nhân sự mở modal chuẩn hóa:
  - Chọn Nhóm: `Product` hoặc `Stakeholder`.
  - Nhập đầy đủ Danh xưng, Họ, Tên, Username, Chức vụ, Ban, Vùng, IP Phone, Email VnE, Gmail.
  - Tự động ánh xạ Nhóm chuyên môn nếu là nhân sự Product.

---

### 4.3. Tính năng Cá nhân hoá (Personalization Engine)

#### A. Bộ chuyển đổi Tài khoản (Account Switcher)
- Tích hợp tại góc phải thanh điều hướng Header.
- Nút hiển thị gọn gàng: Avatar đại diện (chữ cái viết tắt), Tên thành viên và mũi tên mở rộng (loại bỏ nhãn rườm rà).
- Danh sách thả xuống tinh gọn:
  - Mục đầu: `Toàn ban (Xem tất cả)`.
  - Danh sách 12 nhân sự Product với avatar, họ tên và tag chức vụ chuyên môn.
  - Ô tìm kiếm nhanh nhân sự bên trong menu.
- Lưu trữ lựa chọn người dùng vào `localStorage` (`vne_active_product_member_id`) để duy trì trạng thái khi tải lại trang.

#### B. Cá nhân hoá Giao diện & Dữ liệu theo Tài khoản
1. **Banner Cá nhân hóa (Personalization Banner)**:
   - Hiển thị thông tin thành viên đang chọn, chức vụ, số việc đang làm, việc hoàn thành, việc đến hạn hôm nay và số dự án phụ trách.
   - **3 chế độ xem nhanh**:
     - `⭐ Việc của tôi`: Chỉ lọc những việc do mình trực tiếp phụ trách.
     - `📁 Dự án của tôi`: Lọc các việc thuộc các dự án mà mình có tham gia vai trò.
     - `🌐 Tất cả công việc`: Hiển thị toàn bộ công việc trong ban.
2. **Nhận diện Việc & Dự án**:
   - Nhận diện việc của mình trực tiếp tại nhãn Nhân sự (`assignee`) với màu thương hiệu `#963861`, icon và chip `Tôi` (bỏ tag riêng `⭐ Việc của bạn` cạnh tiêu đề).
   - Gắn huy hiệu vai trò (ví dụ: `Dự án của bạn: Product Manager • 2 việc được giao`) trên thẻ dự án.
3. **Tự động gán Tác giả (Author Attribution)**:
   - Khi chỉnh sửa công việc, thêm log cập nhật, hoặc thêm ghi chú dự án, hệ thống tự động điền tên tác giả theo tài khoản đang kích hoạt.

---

### 4.4. Tính năng Báo cáo Standup (Daily Standup Generator)
- Nút "Báo cáo Standup" trên thanh tiêu đề mở bảng tổng hợp tự động theo mẫu họp hàng ngày:
  - **Mục 1: Hôm qua đã hoàn thành**: Tổng hợp danh sách công việc đã đánh dấu hoàn thành gần đây.
  - **Mục 2: Hôm nay đang làm**: Danh sách công việc đang tiến hành (`Đang làm`) có kèm % tiến độ.
  - **Mục 3: Vướng mắc / Cần hỗ trợ (Blockers)**: Các việc quá hạn, việc có độ ưu tiên cao hoặc các ghi chú nghẽn tiến độ.
- **Tùy chọn xuất**: Lọc báo cáo theo cá nhân đang chọn hoặc báo cáo toàn bộ Ban.
- **Nút Copy nhanh (Copy to Clipboard)**: Sao chép toàn bộ nội dung đã định dạng đẹp để dán trực tiếp vào nhóm chat (Lark / Zalo / Slack).

---

### 4.5. Tính năng Nhắc việc & Kiểm soát Tiến độ (Reminder & Urge Control)
- **Bảng nhắc việc (ReminderPanel)**:
  - Đếm tự động số công việc **Quá hạn** (Màu đỏ).
  - Đếm số việc **Đến hạn hôm nay** (Màu vàng hổ phách).
  - Đếm số việc **Chưa cập nhật kết quả / Chưa có link tài liệu**.
  - Nhấp vào từng khối thống kê để tự động lọc danh sách công việc tương ứng.
- **Hệ thống Phím tắt Tiện ích (Keyboard Shortcuts)**:
  - `Enter`: Tạo việc nhanh trên Quick Add Bar.
  - `Ctrl+S` / `Cmd+S`: Lưu nhanh dữ liệu trong Task Detail Drawer hoặc Project Drawer.
  - `ESC`: Đóng mọi Drawer / Modal đang mở.

---

### 4.6. Quy chuẩn Độ rộng & Bố cục Toàn hệ thống (Global Layout & Width Constraints)
- **Độ rộng chuẩn duy nhất (Single Unified Max-Width)**:
  - Toàn bộ các phân hệ chính: **Công việc (Tasks)**, **Dự án (Projects)**, và **Nhân sự (Members)** **BẮT BUỘC** áp dụng độ rộng tối đa chuẩn `max-w-[800px]` (`w-full max-w-[800px] mx-auto`).
  - **Tuyệt đối không tự ý nới rộng sang `max-w-6xl` hay bất kỳ kích thước nào khác** đối với bất kỳ tab nào, đảm bảo trải nghiệm thị giác nhất quán, cân đối và chuyên nghiệp khi chuyển đổi giữa các tab.
- **Khung chứa chính (`main`)**:
  - `className="flex-1 px-4 md:px-0 py-6 md:py-8 w-full max-w-[800px] mx-auto space-y-6"`
- **Container các phân hệ con**:
  - `MembersManager`: `w-full max-w-[800px] mx-auto`
  - `ProjectsManager`: `w-full max-w-[800px] mx-auto`
  - `TrashManager`: `w-full max-w-[800px] mx-auto`

---

### 4.7. Quy chuẩn Thùng rác & Phân quyền Xoá Dữ liệu (Trash & Authorization Specification)
- **Cơ chế Xoá Mềm (Soft-delete Architecture)**:
  - Khi người dùng thực hiện xoá Công việc, Dự án hoặc Nhân sự từ giao diện tác nghiệp, dữ liệu **không bị xoá vĩnh viễn** mà được tự động đóng gói chuyển vào phân hệ **Thùng rác (`TrashItem`)**.
  - Toàn bộ thuộc tính và lịch sử gốc của thực thể được giữ nguyên vẹn trong trường `data` để đảm bảo khôi phục 100% không mất dữ liệu.
- **Cấu trúc Dữ liệu Thùng rác (`TrashItem`)**:
  - `id`: Định danh bản ghi thùng rác (`trash_xxx`).
  - `originalId`: ID thực thể gốc.
  - `type`: Phân loại đối tượng: `'task'` \| `'project'` \| `'member'`.
  - `title`: Tên hiển thị chính.
  - `subtitle`: Thông tin tóm tắt phụ (Ví dụ: Tên dự án, người phụ trách, mã dự án, phòng ban).
  - `deletedAt`: Thời điểm chuyển vào thùng rác (ISO Timestamp).
  - `deletedBy`: Tên thành viên thực hiện thao tác xoá.
  - `data`: Toàn bộ payload dữ liệu gốc của thực thể (`TaskItem` \| `ProjectItem` \| `MemberItem`).
- **Khôi phục Dữ liệu (Restore)**:
  - Mọi thành viên đều có thể bấm **Khôi phục** để đưa công việc, dự án hoặc nhân sự trở lại danh sách hoạt động tương ứng ngay lập tức.
- **Phân quyền Dọn sạch & Xoá Vĩnh viễn (Strict Authorization Rule)**:
  - **Chỉ duy nhất tài khoản của Đặng Tiến Ngọc (`tienngoc` / `tienngoc@vnexpress.net`)** mới có quyền thực hiện **Dọn sạch Thùng rác (Empty Trash)** hoặc **Xoá vĩnh viễn từng mục (Permanent Delete)**.
  - Khi đăng nhập bằng tài khoản khác, nút **Dọn sạch Thùng rác** và nút **Xoá vĩnh viễn** sẽ ở trạng thái vô hiệu hoá (`disabled`) kèm biểu tượng ổ khoá 🔒 và thông báo giải thích rõ quyền hạn quản trị.
- **Giao diện & Trải nghiệm**:
  - **Sidebar chuẩn hoá**: Bỏ tiêu đề nhóm "Giao diện chính", nhóm lọc thời hạn đổi tên thành **"Thời hạn"**.
  - **Xem Chi tiết Dữ liệu đã Xoá (Detail Drawer)**: Bấm vào tiêu đề hoặc nút **Chi tiết** trên từng mục để mở Drawer trượt từ bên phải hiển thị đầy đủ thông tin:
    - **Khối Nhật ký Xoá (Deletion Audit Log)**: Hiển thị nổi bật **Người thực hiện xoá** (`deletedBy`) và **Thời điểm xoá** (`deletedAt` theo định dạng chuẩn).
    - Toàn bộ nội dung gốc của Công việc, Dự án hoặc Nhân sự, bao gồm đầy đủ các liên kết, mục tiêu, giai đoạn và lịch sử thay đổi (`logs`).
  - **Nút điều hướng "Thùng rác"** tại Sidebar bên trái, kèm huy hiệu đếm số lượng mục đang lưu trữ.
  - Bộ lọc nhanh theo loại: *Tất cả*, *Công việc*, *Dự án*, *Nhân sự*.
  - Ô tìm kiếm thời gian thực theo tiêu đề và mô tả.
  - **Tùy chọn Xoá Vĩnh viễn Nhanh (Permanent Delete Option)**:
    - Khi xoá công việc từ `TaskDetailDrawer` hoặc `TaskItemRow`: Cung cấp hộp thoại xác nhận kèm checkbox `[ ] Xoá vĩnh viễn (Không lưu vào Thùng rác)`. Khi tick chọn, công việc được xoá trực tiếp khỏi hệ thống (`tasks`), không tạo bản ghi trong Thùng rác.
    - Trong phân hệ **Thùng rác (`TrashManager`)**: Bổ sung checkbox chọn từng mục và nút `Chọn tất cả`. Khi chọn nhiều mục, hiển thị thanh tác vụ nhanh với các nút:
      - `Khôi phục (N mục đã chọn)`: Khôi phục hàng loạt.
      - `Xoá vĩnh viễn (N mục đã chọn)`: Admin có thể tick chọn nhiều mục và xác nhận xoá vĩnh viễn hàng loạt nhanh chóng mà không cần thao tác từng mục đơn lẻ.
  - **Quy chuẩn Ẩn Phân hệ Checklist Dự án khỏi Giao diện Người dùng**:
    - Tạm thời ẩn nút điều hướng Checklist và Section danh sách đầu việc checklist trong giao diện chi tiết dự án (`ProjectDetailsDrawer`) cũng như nút Checklist nhanh trên thanh `QuickAddBar`.
    - Bảo lưu nguyên vẹn tab "Checklist" trong `SettingsManager` (Quản trị viên) để phục vụ biên tập cấu hình.
  - Hộp thoại xác nhận an toàn (Confirmation Modal) trước khi dọn sạch thùng rác hoặc xoá vĩnh viễn.

---

### 4.8. Quy chuẩn Hệ thống Chuyển động & Hoạt họa Giao diện (Motion & Transitions Specification - Framer Motion Standards)
- **Single Motion Engine**: Toàn bộ hệ thống thống nhất sử dụng thư viện `motion` (`motion/react` từ hệ sinh thái Framer Motion). Tuyệt đối không sử dụng các animation CSS thuần chắp vá thiếu kiểm soát vòng đời hoặc các thư viện hoạt họa bên thứ ba khác.
- **Triết lý Thiết kế Chuyển động (Motion Principles)**:
  - **Tự nhiên & Quán tính thực tế (Natural Physics & Inertia)**: Ưu tiên sử dụng cơ chế vật lý lò xo (`type: 'spring'`) cho các thành phần trượt (Drawers) và phản hồi xúc giác (Haptic micro-interactions); sử dụng đường cong giảm tốc mượt mà (`easeOut` / cubic-bezier `[0.16, 1, 0.3, 1]`) cho các hộp thoại và nội dung chuyển trang.
  - **Tốc độ Tác nghiệp Tối ưu (Snappy Enterprise Performance)**: Thời lượng hoạt họa luôn nằm trong biên độ `150ms - 300ms`, mang lại cảm giác phản hồi nhanh, thanh thoát, không gây độ trễ cản trở năng suất công việc của người dùng.
  - **Kiểm soát Vòng đời Thoát & Vào trọn vẹn (Exit Lifecycle via `<AnimatePresence>`)**: Mọi thành phần hiển thị có điều kiện (Drawer, Modal Pop-up, Accordion mở rộng, Tab chuyển trang) **BẮT BUỘC** phải được bọc trong `<AnimatePresence>` để bảo đảm khi đóng/thoát đối tượng sẽ lướt mượt mà ra ngoài thay vì biến mất đột ngột (unmount giật lag).

#### 1. Quy chuẩn Chuyển động Right Sidebar Drawers (`TaskDetailDrawer`, `ProjectDetailsDrawer`)
- **Lớp nền mờ (Backdrop Overlay)**:
  - `initial={{ opacity: 0 }}`
  - `animate={{ opacity: 1 }}`
  - `exit={{ opacity: 0 }}`
  - `transition={{ duration: 0.22, ease: 'easeOut' }}`
  - Kết hợp với lớp kính mờ `backdrop-blur-xs`.
- **Thân Drawer (Panel Container)**:
  - Vị trí ban đầu: `initial={{ x: '100%' }}` (nằm ngoài lề phải màn hình).
  - Trượt vào: `animate={{ x: 0 }}`.
  - Trượt ra khi đóng: `exit={{ x: '100%' }}`.
  - Thông số vật lý Framer Spring chuẩn hóa: `transition={{ type: 'spring', damping: 30, stiffness: 300, mass: 0.8 }}`.
- **Chuyển đổi Tab bên trong Drawer (`Thông tin` ↔ `Lịch sử`)**:
  - `initial={{ opacity: 0, y: 6 }}`
  - `animate={{ opacity: 1, y: 0 }}`
  - `transition={{ duration: 0.15, ease: 'easeOut' }}`.

- **Khung dùng chung `OverlayShell` (`src/components/OverlayShell.tsx`)**: mọi Drawer và Modal có hoạt họa dùng khung này, đặt trực tiếp trong `<AnimatePresence>`, không tự dựng lớp nền và không dùng `exit` bên trong.
  - Bấm đóng là lớp phủ nhả chuột ngay (`pointer-events: none`); khung trượt ra trong 180ms rồi được gỡ theo hẹn giờ, không chờ hoạt họa chạy xong.
  - `Esc` xử lý bằng `useEscapeToClose`: chỉ đóng lớp mở sau cùng.

#### 2. Quy chuẩn Hộp thoại Pop-up & Modal (`StandupModal`, `ProjectHistoryModal`)
- **Lớp nền mờ (Backdrop Overlay)**: `initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: 'easeOut' }}`.
- **Thân Hộp thoại (Dialog Card)**:
  - Xuất hiện: `initial={{ opacity: 0, scale: 0.95, y: 10 }}` ➔ `animate={{ opacity: 1, scale: 1, y: 0 }}`.
  - Biến mất: `exit={{ opacity: 0, scale: 0.95, y: 8 }}`.
  - Đường cong chuyển động: `transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}`.

#### 3. Quy chuẩn Chuyển đổi Phân hệ / Tab Trang (`App.tsx`)
- Container chính của 4 phân hệ (*Công việc*, *Dự án*, *Nhân sự*, *Thùng rác*) bọc trong `<AnimatePresence mode="wait">` với định danh `key={activeTab}`:
  - `initial={{ opacity: 0, y: 8 }}`
  - `animate={{ opacity: 1, y: 0 }}`
  - `exit={{ opacity: 0, y: -6 }}`
  - `transition={{ duration: 0.18, ease: 'easeOut' }}`.

#### 4. Quy chuẩn Phản hồi Xúc giác Vi mô (Micro-interactions)
- **Nút Checkbox Hoàn thành Công việc (Google Tasks Style)**:
  - Nút tròn với cơ chế đàn hồi khi hover/click:
    - `whileHover={{ scale: 1.15 }}`
    - `whileTap={{ scale: 0.85 }}`
    - `transition={{ type: 'spring', stiffness: 400, damping: 17 }}`.
- **Nút Thao tác Nhanh (Icon Buttons: Xoá, Xem chi tiết, Phím bấm Tác vụ)**:
  - `whileHover={{ scale: 1.12 }}`
  - `whileTap={{ scale: 0.9 }}`.
- **Khối Mở rộng / Thu gọn (Accordion & QuickAddBar options)**:
  - Bọc trong `<AnimatePresence>` với class `overflow-hidden`:
    - `initial={{ opacity: 0, height: 0 }}`
    - `animate={{ opacity: 1, height: 'auto' }}`
    - `exit={{ opacity: 0, height: 0 }}`
    - `transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}`.

#### 5. Nguồn Tham chiếu Chi tiết & Rào chắn Kỹ thuật (Reference Skill & Guardrails)
- **Skill tham chiếu**: Mọi quy tắc easing, duration, spring, hiệu năng và khả năng tiếp cận ở Mục 4.8 được đúc kết từ bộ tài liệu chi tiết tại [`.claude/skills/emil-design-engineering/`](.claude/skills/emil-design-engineering/SKILL.md) (đăng ký chuẩn dưới dạng Claude Code Skill, tự động được nạp bởi Claude Code khi làm việc liên quan đến UI/animation; các công cụ đọc `AGENTS.md` khác như Antigravity tham chiếu trực tiếp mục này). Khi cần chi tiết sâu hơn (form/control, touch/a11y, component API, marketing page, performance), tra cứu các file `.md` tương ứng trong cùng thư mục.
- **`prefers-reduced-motion` (bắt buộc, áp dụng toàn cục)**: Root App (`src/main.tsx`) được bọc trong `<MotionConfig reducedMotion="user">` — tự động tắt mọi hoạt họa Framer Motion khi hệ điều hành bật "Reduce Motion", không cần kiểm tra `useReducedMotion()` thủ công ở từng component.
- **Thang `z-index` cố định (Fixed Scale)**: `z-40` (dropdown/submenu lồng trong Drawer) → `z-50` (Drawer, Modal chuẩn) → `z-60` (Modal xác nhận lồng trên Drawer/Modal khác) → `z-[70]` (Toast thông báo hệ thống, luôn nổi trên cùng). Tuyệt đối không dùng giá trị tuỳ tiện kiểu `z-[9999]`.
- **Nợ kỹ thuật đã ghi nhận (Known Debt — chưa xử lý toàn bộ)**: Codebase hiện còn dùng `transition-all` (Tailwind) rải rác ở nhiều component thay vì khai báo đúng thuộc tính cần chuyển động (`transition-colors`, `transition-transform`...). Không hồi tố toàn bộ trong 1 lần vì phạm vi đổi quá lớn/rủi ro cao; **bắt buộc khi sửa hoặc tạo mới component có dùng `transition-all`, phải thay bằng thuộc tính cụ thể** theo đúng khuyến nghị của skill tham chiếu ở trên.

---

### 4.9. Quy chuẩn Hệ thống Phân quyền Truy cập (Role-Based Access Control - RBAC)

Hệ thống hoạt động trên nguyên tắc **Mặt phẳng chung (Unified Workspace)**: Mọi thành viên đều có thể quan sát, nắm bắt tiến độ và trao đổi công việc toàn ban. Quyền tác nghiệp được phân định rõ ràng dựa trên 5 hành vi và 4 nhóm thực thể:

#### 1. Danh mục 5 Hành vi (Actions)
- **1. Tạo (`create`)**: Tạo mới thực thể.
- **2. Xem (`view`)**: Xem thông tin chi tiết trên mặt phẳng chung.
- **3. Sửa (`edit`)**: Chỉnh sửa dữ liệu, cập nhật tiến độ.
- **4. Xoá (`delete`)**: Chuyển thực thể vào Thùng rác hoặc xoá vĩnh viễn.
- **5. Khôi phục (`restore`)**: Khôi phục thực thể từ Thùng rác về trạng thái hoạt động.

#### 2. Danh mục 4 Nhóm Thực thể (Entities)
- **a. Công việc (`Tasks`)**
- **b. Dự án (`Projects`)**
- **c. Nhân sự (`Members`)**
- **d. Thùng rác (`Trash`)**

#### 3. Ma trận 3 Nhóm Quyền Chuẩn hóa (Role Matrix)

| Nhóm quyền | Đối tượng áp dụng | Công việc (a) | Dự án (b) | Nhân sự (c) | Thùng rác (d) | Ghi chú quyền hạn |
|---|---|---|---|---|---|---|
| **1. Executive** (Chuyên viên) | UX/UI Designer, SEO, Data Specialist | `a1234` | `b2` (riêng `binhminh`, `duytung`, `ngocson`: `b12345` với dự án do mình tạo) | `c2` | `d25` | • Chỉ sửa, xoá công việc do chính mình tạo (`createdBy`/`assignee`).<br>• Dự án & Nhân sự: Chỉ xem. **Riêng nhân sự UX/UI Designer có quyền chỉnh sửa thông tin các liên kết trong Dự án (Section 3: Liên kết) để hỗ trợ cho PM**.<br>• Thùng rác: Chỉ khôi phục mục do chính mình đã xoá (`deletedBy`). |
| **2. Manager** (Quản lý) | Product Manager (ngoại trừ Admin) | `a1234` | `b12345` | `c2` | `d25` | • Sửa, xoá công việc do mình tạo. **Có quyền chỉnh sửa việc của các nhân sự trong dự án mà mình phụ trách (`leadName`/PM/người tạo), không được phép chỉnh sửa dự án không phụ trách (trừ việc do mình tạo)**.<br>• Tạo dự án mới; chỉ sửa, xoá dự án do mình tạo/phụ trách.<br>• Nhân sự: Chỉ xem.<br>• Thùng rác: Chỉ khôi phục mục do chính mình đã xoá. |
| **3. Admin** (Quản trị viên) | Tài khoản Đặng Tiến Ngọc (`tienngoc`) | `a1234` | `b12345` | `c12345` | `d245` | • Toàn quyền tối cao trên toàn bộ hệ thống: Tạo, Xem, Sửa, Xoá, Khôi phục mọi Công việc, Dự án, Nhân sự.<br>• Độc quyền thực hiện Xoá vĩnh viễn và Dọn sạch toàn bộ Thùng rác. |

#### 4. Quy tắc Nghiệp vụ Quyền sở hữu (Ownership Rules)
1. **Quyền sở hữu Công việc**: Xác định qua trường `createdBy` (hoặc log khởi tạo ban đầu, fallback về người phụ trách `assignee`). Riêng Manager phụ trách dự án có quyền sửa công việc của tất cả nhân sự trong dự án đó.
2. **Quyền sở hữu Dự án**: Xác định qua trường `createdBy` (hoặc người phụ trách Lead, PM của dự án).
   - **Executive được cấp quyền tạo dự án** (`PROJECT_CREATOR_USERNAMES` trong `src/utils/rbac.ts`: `binhminh`, `duytung`, `ngocson`): tạo dự án; sửa, xoá, quản lý giai đoạn chỉ với dự án do chính mình tạo (`createdBy`), không mở rộng theo Lead/PM.
3. **Quyền chỉnh sửa Liên kết Dự án**: Cả Lead, PM và nhân sự UX/UI Designer đều có quyền cập nhật nhanh các đường dẫn làm việc/kết quả tại Section 3 của Chi tiết Dự án.
4. **Quyền khôi phục Thùng rác**: Xác định qua trường `deletedBy` tự động lưu lại danh tính tài khoản tại thời điểm xoá.

#### 5. Đặc quyền Quản trị Nâng cao dành riêng cho Admin (Advanced Admin Privileges)
1. **Reset Mật khẩu Nhân sự (`AdminResetPasswordModal`)**:
   - Admin có quyền đặt lại mật khẩu cho bất kỳ thành viên nào trong Ban Sản phẩm (truy cập qua icon `KeyRound` trên thẻ nhân sự).
   - Hỗ trợ 2 chế độ:
     - *Mật khẩu mặc định hệ thống*: Khôi phục về mật khẩu chuẩn và kích hoạt cờ yêu cầu đổi mật khẩu.
     - *Mật khẩu tạm thời tự chọn*: Cấp mật khẩu mới (tối thiểu 6 ký tự).
   - Tự động mã hóa SHA-256 một chiều và đồng bộ lên Supabase (`member_credentials`). Cờ `is_default_password` tự động gán `true` để ép buộc người dùng phải thiết lập mật khẩu mới ngay khi đăng nhập.
2. **Gửi Thông điệp Điều hành tới Nhân sự (`AdminSendMessageModal`)**:
   - Admin có quyền gửi thông điệp riêng hoặc thông báo toàn thể tới 1 hoặc nhiều thành viên Ban Sản phẩm (loại `admin_broadcast`).
   - Giao diện hỗ trợ chọn nhanh theo Nhóm chuyên môn (Tất cả, PM, UX/UI, SEO, Data) hoặc tìm kiếm và tick chọn từng cá nhân.
   - Nội dung thông điệp gửi đi được tự động lưu vào bảng `notifications` trên Supabase, đồng bộ tức thì qua Realtime, phát sinh âm thanh/toast thông báo và kích hoạt Web Push trên trình duyệt người nhận.
   - Vị trí truy cập: Nút `[Gửi thông điệp]` trên Header Drawer Thông báo, Banner điều hành trên trang Nhân sự, và nút `Megaphone` trên từng thẻ nhân sự.

---

### 4.10. Quy chuẩn Góc nhìn Mặc định theo Vai trò (Default Perspective per Role)
Hệ thống tự động kích hoạt phạm vi công việc mặc định ngay khi đăng nhập dựa trên cấp bậc tài khoản:
1. **Admin** (`tienngoc`): Kích hoạt góc nhìn **`Toàn bộ phận`** (`all`) để bao quát toàn diện tiến độ của tất cả nhân sự và dự án.
2. **Manager** (`huyanh`, `nguyenhieu`): Kích hoạt góc nhìn **`Dự án của tôi`** (`my-projects`) để tập trung theo dõi các dự án do chính mình làm Lead/PM.
3. **Executive** (Nhân sự Product còn lại): Kích hoạt góc nhìn **`Của tôi`** (`mine`) để lập tức làm việc với các đầu việc do chính mình phụ trách (`assignee`).
- Người dùng có thể linh hoạt chuyển đổi giữa 3 góc nhìn này bất kỳ lúc nào tại menu tài khoản ở Header góc phải.

---

### 4.11. Quy chuẩn Thanh Điều kiện Lọc Được Ghim (ActiveFiltersBar)
1. **Vị trí & Ghim cố định (Pinned / Sticky)**:
   - Ghim cố định (`sticky top-0 z-20`) liền mạch ngay dưới Header của vùng nội dung chính.
   - Khi cuộn màn hình qua danh sách công việc dài, thanh điều kiện lọc và Header luôn được giữ cố định ở đầu trang, đảm bảo người dùng luôn nắm bắt được ngữ cảnh lọc hiện tại.
2. **Mục đích & Tương tác thuận tiện**:
   - Giúp người dùng tức thì nhận biết toàn bộ các tiêu chí lọc đang được kích hoạt (Dự án, Nhân sự, Trạng thái, Thời hạn, Nhóm, Từ khóa). Tự động ẩn khi không có tiêu chí lọc phát sinh ngoài góc nhìn mặc định của người dùng.
   - Mỗi tiêu chí hiển thị dưới dạng badge phẳng nhỏ gọn kèm nút `x` xóa nhanh (hỗ trợ hover đổi màu đỏ và vùng bấm thoải mái).
   - Nút **`+ Thêm lọc`**: Cho phép bổ sung nhanh các tiêu chí lọc (Dự án, Trạng thái, Thời hạn, Nhóm) qua popover trực tiếp ngay trên thanh ghim mà không cần cuộn trang lên trên.
   - Nút **`Xóa bộ lọc`** (icon `RotateCcw`): Đặt lại toàn bộ các điều kiện lọc về **mặc định công việc của từng User** đang đăng nhập (Executive về *Của tôi*, Manager về *Dự án của tôi*, Admin về *Toàn bộ phận*), tuyệt đối không tự ý chuyển người dùng về danh sách toàn bộ phận.
3. **Tác vụ khi bấm Logo hệ thống (Sidebar Logo Action)**:
   - Khi bấm vào Logo & Tên hệ thống (VnExpress Product / Công việc) tại Left Sidebar: Hệ thống chuyển về tab Công việc (`tasks`), cuộn mượt lên đầu trang và tự động đặt lại toàn bộ các điều kiện lọc về mặc định công việc của User tương ứng.
4. **Phong cách thiết kế (EDITOR.md & Design System)**:
   - Thiết kế tinh gọn, trang nhã: nền `#fafafa`, viền dưới `#e5e7eb`, bóng mờ `shadow-2xs` tách biệt rõ nét với danh sách trượt bên dưới.
   - Font chữ chuẩn `Merriweather Sans` (`font-ui`), text súc tích, trực diện. Tự động ẩn khi không có bất kỳ điều kiện lọc nào kích hoạt để giữ không gian thoáng đãng.

---

### 4.12. Quy chuẩn Bộ lọc Dự án Left Sidebar (Project Filter Toggle)
Tại danh sách dự án thuộc Left Sidebar:
1. **Mặc định**:
   - Tiêu đề nhóm: **`Đang triển khai`** (cơ chế lấy dữ liệu bao gồm cả các dự án có trạng thái `'Đang triển khai'` và `'Chưa triển khai'`, giữ nguyên text tiêu đề và nút bấm theo đúng yêu cầu).
   - Nút chuyển chế độ bên phải: **`Tất cả (xx)`** (với `xx` là tổng số lượng dự án trong hệ thống).
2. **Khi bấm `Tất cả (xx)`**:
   - Tiêu đề nhóm chuyển thành: **`Toàn bộ dự án`**.
   - Nút chuyển chế độ bên phải đổi thành: **`Chỉ đang triển khai`** để người dùng có thể quay lại chế độ xem gọn.
3. **Quy tắc Sắp xếp Danh sách Dự án (Alphabetical Sorting & Others Pinning)**:
   - Danh sách dự án (cả ở chế độ *Đang triển khai* và *Toàn bộ dự án*) luôn được **sắp xếp theo thứ tự bảng chữ cái Alphabet (A-Z)** theo chuẩn tiếng Việt.
   - Dự án đặc biệt **"Chưa xác định (Others)"** luôn luôn được neo cố định ở **vị trí cuối cùng** của danh sách để người dùng tiện tra cứu và lọc các công việc phát sinh tự do.
4. **Cây Thư mục & Dự án gọn**:
   - Chỉ hiện thư mục có dự án đang hiện hoặc có việc đang mở (tính cả thư mục con); thư mục trống ẩn. Bấm `Tất cả (xx)` hiện mọi thư mục và dự án, bấm `Thu gọn` để quay lại.
   - Thư mục con mặc định thu gọn, hiện số dự án bên trong (`· 3 dự án`); tự mở khi đang chọn thư mục hoặc dự án bên trong.
   - Dự án chưa gán thư mục được xếp theo `inferProjectFolderId` (`src/utils/folderUtils.ts`): Awards, Forum, Giải thưởng vào `Sự kiện & Giải thưởng`; Xe, Mobility Awards vào `Xe`; Editor, Application vào `Hệ thống & Nội bộ`.
5. **Quy chuẩn Kích thước & Vị trí Icon Sao ⭐ (Sidebar Width & Star Position)**:
   - Chiều rộng của Left Sidebar được tối ưu thành `w-80` (320px) để đảm bảo không gian hiển thị rộng rãi, tránh cắt cụt các tên dự án dài.
   - Biểu tượng sao ⭐ của **Dự án chiến lược** được đặt **ngay liền kề sau tiêu đề dự án** (ví dụ: `Overseas ⭐`) thay vì căn xa về mép phải, trong khi badge số lượng công việc vẫn căn mép phải, vừa đảm bảo trục đọc dọc thẳng hàng vừa nhận diện dự án chiến lược tức thì.
6. **Bỏ tiền tố Xưng hô cho Nhân sự Product & Thao tác Chọn Product Owner**:
   - Trong trang Dự án (`ProjectsManager`) và Chi tiết dự án (`ProjectDetailsDrawer`), các chức danh Product (PM, UX/UI Designer, SEO, Data, Lead) không kèm tiền tố danh xưng ("Anh", "Chị"), hiển thị dạng `"Họ và Tên - IP Phone"`.
   - Nhóm Stakeholder / Product Owner vẫn giữ nguyên tiền tố xưng hô.
   - Khi chỉnh sửa dự án, sau khi người dùng chọn xong Product Owner từ danh sách Stakeholder, hộp gợi ý lựa chọn tự động đóng lại để tối ưu hóa thao tác người dùng.
7. **Đồng bộ Lọc Thời gian theo Góc nhìn Phân vai**:
   - Các bộ đếm Quá hạn, Đến hạn hôm nay và danh sách công việc trên thanh `ReminderPanel` luôn tự động đồng bộ theo phạm vi góc nhìn đang chọn (`Của tôi`, `Dự án của tôi`, hoặc các điều kiện lọc Dự án / Thành viên đang kích hoạt).

---

### 4.13. Quy chuẩn Hệ thống Thông báo Cá nhân Có Định hướng (Targeted Notification System)
1. **Giao diện Ngăn kéo (Right Sidebar Drawer)**:
   - Module `NotificationDrawer.tsx` mở từ mép phải màn hình khi bấm vào icon Chuông (`Bell`) trên Header.
   - Hiển thị badge số lượng thông báo chưa đọc màu đỏ nổi bật.
2. **Cơ chế Định hướng Thông báo theo Phân vai Dự án (Targeted Routing)**:
   - Khi **Executive** tạo hoặc cập nhật công việc: Hệ thống tự động gửi thông báo trực tiếp đến **Product Manager** phụ trách dự án đó.
   - Khi **Product Manager** tạo hoặc phân công công việc: Hệ thống gửi thông báo trực tiếp đến **Executive** được giao việc (`assignee`).
   - Tránh việc gửi thông báo tràn lan (Spam Notifications) cho toàn bộ thành viên không liên quan.
3. **Cấu trúc Dữ liệu Bảng `notifications` (Supabase Table)**:
   - `id`: TEXT khóa chính (`notif-timestamp-hash`).
   - `recipient_name`: Họ tên người nhận thông báo (`Trần Huy Anh`, `Đặng Tiến Ngọc`, v.v.).
   - `recipient_id`: Username/ID người nhận thông báo (`huyanh`, `nguyenhieu`, `tienngoc`, v.v.).
   - `actor_name`: Họ tên người thực hiện hành động (Executive, PM hoặc Hệ thống).
   - `project_id` & `project_name`: ID và Tên dự án liên quan.
   - `task_id` & `task_title`: ID và Tiêu đề công việc liên quan.
   - `type`: Loại thông báo (`task_created`, `task_completed`, `task_blocked`, `task_assigned`, `task_updated`).
   - `title`: Tiêu đề tóm tắt ngắn gọn.
   - `content`: Chi tiết nội dung thông báo.
   - `is_read`: Boolean trạng thái đã đọc hay chưa (mặc định `false`).
   - `created_at`: Thời gian tạo (TIMESTAMPTZ).
   - *Mã SQL khởi tạo Supabase*:
     ```sql
     CREATE TABLE IF NOT EXISTS public.notifications (
       id TEXT PRIMARY KEY,
       recipient_name TEXT NOT NULL,
       recipient_id TEXT,
       actor_name TEXT,
       project_id TEXT,
       project_name TEXT,
       task_id TEXT,
       task_title TEXT,
       type TEXT NOT NULL,
       title TEXT NOT NULL,
       content TEXT NOT NULL,
       is_read BOOLEAN DEFAULT false,
       created_at TIMESTAMPTZ DEFAULT now()
     );
     CREATE INDEX IF NOT EXISTS idx_notifications_recipient ON public.notifications (recipient_name);
     CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON public.notifications (created_at DESC);
     ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
     CREATE POLICY "Allow all read on notifications" ON public.notifications FOR SELECT USING (true);
     CREATE POLICY "Allow all insert on notifications" ON public.notifications FOR INSERT WITH CHECK (true);
     CREATE POLICY "Allow all update on notifications" ON public.notifications FOR UPDATE USING (true);
     CREATE POLICY "Allow all delete on notifications" ON public.notifications FOR DELETE USING (true);
     ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;
     ```
4. **Tương tác**: Cho phép click vào thông báo để mở trực tiếp Task hoặc Project tương ứng, hỗ trợ nút "Đánh dấu tất cả đã đọc".
5. **Tính năng Thông báo Đẩy Trình duyệt (Web Push Notifications)**:
   - Tích hợp chuẩn Web Notification API & Service Worker (`public/sw.js`).
   - Nhận thông báo trực tiếp trên màn hình desktop/mobile ngay cả khi người dùng đang chuyển sang tab khác hoặc thu nhỏ trình duyệt.
   - Tích hợp thanh điều khiển Web Push trong `NotificationDrawer`: Nút yêu cầu cấp quyền ("Bật ngay"), chuyển đổi Trạng thái Bật/Tắt, nút "Thử thông báo" để kiểm tra tức thì trên màn hình, và hướng dẫn khi trình duyệt chặn quyền.
   - Tự động kích hoạt thông báo đẩy khi thành viên được giao việc mới (`task_assigned`), task hoàn thành (`task_completed`), task bị nghẽn (`task_blocked`), hoặc nhắc nhở các việc đến hạn/quá hạn trong ngày khi mở ứng dụng.
   - Khi bấm vào thông báo Web Push trên màn hình hệ thống: Tự động chuyển tiêu điểm (focus) về tab WMS và mở trực tiếp chi tiết công việc liên quan.
6. **Cơ chế Kiểm tra & Hướng dẫn Cá nhân hóa theo Hệ điều hành và Trình duyệt (Personalized OS/Browser Guidance)**:
   - Hệ thống tự động kiểm tra trạng thái quyền thông báo của người dùng (`default`, `denied`, hoặc `granted`).
   - Tự động nhận diện chính xác Hệ điều hành (`macOS`, `Windows`, `iOS`, `Android`, `Linux`) và Trình duyệt (`Chrome`, `Safari`, `Edge`, `Firefox`, `Cốc Cốc`).
   - **Khi chưa bật (`default`)**: Hiển thị hướng dẫn ngắn gọn phù hợp với trình duyệt đang dùng, kèm nút "Bật ngay".
   - **Khi bị chặn (`denied`)**: Hiển thị quy trình 3 bước mở khóa trực quan riêng cho trình duyệt đó (vị trí icon ⚙️/🔒 trên thanh URL, đổi quyền sang "Cho phép", và tải lại trang).
   - **Vị trí tinh tế, không gây phiền nhiễu**:
     - *Trong NotificationDrawer*: Card `PersonalizedWebPushCard` nằm gọn trên đầu ngăn kéo thông báo.
     - *Ngoài màn hình công việc*: Banner mỏng `WebPushPromptBanner` cao 34px, có nút đóng vĩnh viễn `✕` (lưu `localStorage` để không làm phiền lại).
   - **Thông điệp súc tích**: Định dạng ngắn gọn, trực quan, có biểu tượng chỉ dẫn rõ ràng.

---

### 4.14. Quy chuẩn Thời gian làm việc & Mục Thiết lập trong Workspace (Working Time & Admin Settings Specification)
1. **Quy chuẩn Thời gian làm việc (Standard Working Schedule)**:
   - **Ngày làm việc trong tuần**: Thứ Hai đến hết thứ Sáu. Nghỉ cố định Thứ Bảy và Chủ Nhật.
   - **Khung giờ làm việc**: Từ `08:00` đến `17:30` (Nghỉ trưa: `12:00` – `13:30`, tương đương 8 giờ làm việc/ngày).
   - **Ngày lễ (National Holidays)**: Các ngày nghỉ lễ quốc gia trong năm (Tết Dương lịch, Tết Nguyên Đán, Giỗ tổ Hùng Vương, 30/4 & 1/5, Quốc khánh 2/9...).
   - **Ngày làm bù (Compensatory Workdays)**: Những ngày Thứ Bảy hoặc Chủ Nhật được chỉ định làm việc bù (tính trọng số 1.0 ngày làm việc).
   - **Nghỉ phép nhân sự (Member Leaves)**: Quản lý các ngày nghỉ phép năm, nghỉ ốm, việc gia đình cụ thể theo từng nhân sự. Hỗ trợ ghi nhận nghỉ cả ngày hoặc nửa buổi (sáng hoặc chiều = 0.5 ngày làm việc).
2. **Mục đích Tính toán & Ứng dụng**:
   - Dùng để tính toán chính xác **Số ngày triển khai công việc** thực tế của nhân sự trên từng dự án (chỉ tính ngày làm việc, loại trừ T7, CN, ngày lễ và ngày nhân sự xin nghỉ phép; cộng thêm các ngày làm bù).
   - Chuẩn hóa thông tin ngày vào làm (`joinDate`): Hiển thị dạng chuẩn `Vào: Fri, 11 Sep 2026 (xxx ngày)` tương ứng với số ngày làm việc thực tế đã cống hiến tính đến thời điểm hiện tại.
3. **Phân quyền Truy cập & Phạm vi Nhân sự (RBAC Scoped)**:
   - Mục **`Thiết lập`** trong nhóm Work Space ở Left Sidebar **dành riêng cho tài khoản Admin** (`tienngoc`).
   - Danh mục nhân sự trong đơn Nghỉ phép và Tra cứu ngày công **chỉ áp dụng đối với nhân sự thuộc bộ phận Product** (`Product Manager`, `UX/UI Designer`, `SEO`, `Data`), không hiển thị nhân sự ngoài ban.
   - Tab `Database` đã được lược bỏ khỏi giao diện người dùng sau khi hoàn tất khởi tạo các bảng trên Supabase.
4. **Cơ chế Ngày làm bù & Xin nghỉ nửa buổi (Compensatory Workdays & Half-day Leaves)**:
   - *Ngày làm bù (`compensatory_workdays`)*: Cho phép tạo ngày làm bù vào cuối tuần kèm lý do, tự động tính 1.0 ngày công.
   - *Xin nghỉ nửa buổi (`session: 'morning' | 'afternoon'`)*: Cho phép chọn buổi sáng hoặc buổi chiều, hệ thống tự động tính trừ 0.5 ngày công thay vì 1.0 ngày.
5. **Cơ chế Lưu trữ & Cấu trúc Database Supabase (Đã khởi tạo)**:
   - Dữ liệu hiện được lưu trữ và đồng bộ an toàn trên thiết bị thông qua `workingTimeService.ts` (`localStorage`).
   - Cấu trúc 4 bảng đã khởi tạo trên Supabase:
   ```sql
   -- Bảng 1: Lịch làm việc
   CREATE TABLE IF NOT EXISTS public.working_schedule_config (
     id TEXT PRIMARY KEY DEFAULT 'default',
     work_days INTEGER[] DEFAULT ARRAY[1, 2, 3, 4, 5],
     start_time TEXT DEFAULT '08:00',
     end_time TEXT DEFAULT '17:30',
     lunch_break_start TEXT DEFAULT '12:00',
     lunch_break_end TEXT DEFAULT '13:30',
     note TEXT,
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
   );

   -- Bảng 2: Ngày lễ
   CREATE TABLE IF NOT EXISTS public.system_holidays (
     id TEXT PRIMARY KEY,
     name TEXT NOT NULL,
     start_date DATE NOT NULL,
     end_date DATE NOT NULL,
     days_count INTEGER NOT NULL DEFAULT 1,
     is_recurring BOOLEAN DEFAULT FALSE,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
   );

   -- Bảng 3: Ngày làm bù
   CREATE TABLE IF NOT EXISTS public.compensatory_workdays (
     id TEXT PRIMARY KEY,
     name TEXT NOT NULL,
     date DATE NOT NULL,
     note TEXT,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
   );

   -- Bảng 4: Nghỉ phép nhân sự (Hỗ trợ nghỉ nửa buổi sáng/chiều)
   CREATE TABLE IF NOT EXISTS public.member_leaves (
     id TEXT PRIMARY KEY,
     member_id TEXT,
     member_name TEXT NOT NULL,
     start_date DATE NOT NULL,
     end_date DATE NOT NULL,
     session TEXT DEFAULT 'all_day', -- 'all_day', 'morning', 'afternoon'
     days_count NUMERIC(4, 1) NOT NULL DEFAULT 1.0,
     reason TEXT DEFAULT 'Nghỉ phép năm',
     status TEXT DEFAULT 'Đã duyệt',
     created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
   );
   ```

6. **Quản trị Master Checklist Dự án trong Thiết lập (Master Checklist Management)**:
   - Tích hợp tab **`Checklist ({count})`** trong mục Thiết lập hệ thống (`SettingsManager`).
   - Cung cấp đầy đủ các tác vụ quản trị:
     - **Thêm mới**: Bổ sung tiêu chuẩn vào bất kỳ giai đoạn nào (1 đến 5) với lựa chọn chèn vào đầu hoặc cuối giai đoạn.
     - **Sửa**: Điều chỉnh nội dung câu hỏi/tiêu chuẩn và chuyển giai đoạn nếu cần.
     - **Xoá**: Gỡ bỏ tiêu chuẩn khỏi bộ tiêu chuẩn mẫu với modal xác nhận an toàn.
     - **Thay đổi vị trí (Reorder)**: Di chuyển lên / Di chuyển xuống trực tiếp trong cùng giai đoạn bằng các nút `ArrowUp` / `ArrowDown`.
     - **Khôi phục gốc (Reset to Defaults)**: Khôi phục lại bộ 34 tiêu chuẩn chuẩn hóa ban đầu của Ban Sản phẩm bất kỳ lúc nào.
   - **Cơ chế Lưu trữ Supabase**: Dữ liệu Master Checklist Template được lưu trữ vĩnh viễn và tập trung tại bảng `system_settings` (khóa `master_checklist_template`), tự động nạp khi khởi động ứng dụng và màn hình Thiết lập, giải quyết triệt để lỗi hoàn nguyên về mặc định.
   - Khi Master Checklist thay đổi, hệ thống phát tín hiệu `wms_checklist_template_updated` để tự động cập nhật ngay trên các màn hình mở việc và chi tiết dự án.

7. **Quản trị Công việc Lặp lại Chu kỳ (Automated Recurring Tasks Engine - Commercial Ready)**:
   - **Cơ chế Chống trùng lặp Tuyệt đối (Zero-Duplicate Engine)**:
     - **Khoá đa tab phân tán (Cross-Tab Lock)**: Sử dụng khóa nguyên tử có thời hạn (`vne_recurring_engine_lock_timestamp`, timeout 15 giây), ngăn chặn hoàn toàn việc mở nhiều tab đồng thời sinh trùng lặp task trong cùng một phút.
     - **Định danh tất định (Idempotent Deterministic ID)**: Task sinh ra cho mỗi chu kỳ sử dụng ID quy ước cố định `task-rec-${rule.id}-${cycleDate}` thay vì sinh chuỗi ngẫu nhiên.
     - **Kiểm tra 3 lớp (Triple Deduplication)**: Kiểm tra đồng thời cả 3 nguồn: (1) `tasks` hiện hành, (2) `trash` (thùng rác), (3) `lastGeneratedAt`. Nếu task đã tồn tại hoặc người dùng đã chủ động xóa bỏ task chu kỳ của ngày đó vào thùng rác, hệ thống tuyệt đối không sinh lại mà tự động tịnh tiến chu kỳ sang mốc tiếp theo.
     - **Tua nhanh chu kỳ quá khứ (Fast-Forward Next Cycle)**: Nếu quy tắc bị lỡ nhiều chu kỳ, hệ thống tự động tua thẳng tới chu kỳ tiếp theo trong tương lai thay vì sinh dồn dập hàng loạt task quá khứ.
     - **Lưu vết xóa vĩnh viễn (Rule Deletion Tombstones)**: Ghi nhận danh sách ID quy tắc đã xóa (`vne_deleted_recurring_rule_ids`), ngăn cơ chế đồng bộ Supabase hồi sinh lại các quy tắc đã xóa.
   - **Tương tác Quản lý Quy tắc Trực tiếp từ Giao diện Chi tiết Task (`TaskDetailDrawer`)**:
     - Cho phép xem chu kỳ, mốc ngày giờ chạy tiếp theo ngay trên Drawer công việc.
     - Nút **`Tạm dừng` / `Tiếp tục`**: Chuyển đổi trạng thái hoạt động của quy tắc ngay tại chỗ.
     - Nút **`Sửa`**: Mở modal điều chỉnh tần suất lặp, ngày chạy chu kỳ tiếp theo và thời điểm kết thúc.
     - Nút **`Xoá chu kỳ`**: Modal xác nhận xoá vĩnh viễn quy tắc lặp và gỡ liên kết lặp khỏi task hiện hành.
   - **Quản trị Toàn diện tại Cài đặt (`SettingsManager`)**:
     - Bổ sung ô nhập trực tiếp `Ngày chạy tiếp theo (Next Run Date)` và `Giờ chạy trong ngày (Next Run Time)` trong modal tạo/sửa quy tắc.
     - Nút **`Xoá`** quy tắc sử dụng modal xác nhận trực quan chuyên dụng, loại bỏ hoàn toàn hàm `confirm()` gốc của trình duyệt.

---

### 4.15. Quy chuẩn Friendly URL & Deep Linking (Semantic Routing Specification)
1. **Mục đích & Trải nghiệm**:
   - Cung cấp định dạng đường dẫn URL ngữ nghĩa, thân thiện, ngắn gọn để thành viên chia sẻ trực tiếp cho nhau qua Chat FPT, Zalo, Teams, Slack, Email.
   - Khi người nhận mở đường dẫn, hệ thống tự động nhận diện và kích hoạt đúng trang chức năng hoặc tự động mở Right Sidebar Drawer của công việc/dự án tương ứng.
2. **Cấu trúc Đường dẫn Chuẩn hóa (Path-based URLs)**:
   - **Các lớp trang**:
     - Công việc: `/tasks` (hoặc alias `/cong-viec`)
     - Dự án: `/projects` (hoặc alias `/du-an`)
     - Nhân sự: `/members` (hoặc alias `/nhan-su`)
     - Thiết lập: `/settings` (hoặc alias `/thiet-lap`)
     - Thùng rác: `/trash` (hoặc alias `/thung-rac`)
   - **Chi tiết Công việc**: `/tasks/:taskId` (ví dụ: `/tasks/t-1`, `/tasks/task-1789...`) ➔ Mở trang Công việc kèm Right Drawer chi tiết công việc.
   - **Chi tiết Dự án**: `/projects/:codeOrId` (ví dụ: `/projects/YKIEN`, `/projects/p-1`) ➔ Mở Right Drawer chi tiết dự án.
   - **Lọc việc theo Dự án**: `/tasks?project=:codeOrId` (ví dụ: `/tasks?project=YKIEN`) ➔ Mở trang Công việc đã được kích hoạt bộ lọc dự án.
3. **Cơ chế Đồng bộ & Trình duyệt (HTML5 History API & Popstate)**:
   - Đồng bộ 2 chiều mượt mà giữa URL trên trình duyệt và trạng thái ứng dụng bằng `window.history.pushState` / `replaceState` mà không reload trang.
   - Hỗ trợ đầy đủ phím điều hướng **Quay lại (Back)** và **Tiến tới (Forward)** của trình duyệt thông qua lắng nghe sự kiện `popstate`.
   - Đóng popup hoặc chuyển sang popup khác thì thay mục lịch sử hiện tại (`replaceState`), để nút Back không bật lại popup vừa đóng.
   - Cấu hình rewrites SPA toàn diện trên Vercel (`vercel.json`) đảm bảo không bị lỗi 404 khi truy cập trực tiếp từ link chia sẻ.
4. **Nút Sao chép Liên kết 1-Click (Quick Share)**:
   - Tích hợp nút **"Sao chép link"** (icon `Share2`) trực tiếp trên Header của `TaskDetailDrawer` và `ProjectDetailsDrawer`.
   - Tự động sao chép Full URL vào Clipboard và hiển thị trạng thái "Đã chép link" trong 2 giây.

---

### 4.16. Quy chuẩn Cảnh báo Giai đoạn & Deadline Dự án trước 3 ngày (Project & Phase Deadline Alerts Specification)
1. **Mục đích & Ý nghĩa Nghiệp vụ**:
   - Tự động giám sát chặt chẽ các mốc bàn giao sản phẩm quan trọng: **Giai đoạn dự án (`phase.dueDate`)** và **Deadline nghiệm thu dự án (`project.targetDate`)**.
   - Cảnh báo trực diện cho **PM phụ trách dự án** và **nhân sự tham gia dự án** (Designer, SEO, Data, nhân sự có task trong dự án) trước 3 ngày để chủ động bám sát tiến độ, kiểm thử, nghiệm thu và phối hợp liên phòng ban.
2. **Quy tắc Kiểm tra & Xác định Cảnh báo**:
   - **Giai đoạn dự án (`ProjectPhase`)**:
     - Áp dụng cho các giai đoạn có ngày hạn chót `dueDate` hợp lệ và trạng thái chưa hoàn thành (`isPhaseCompleted` kiểm tra loại trừ cả `'Đã hoàn thành'`, `'Hoàn thành'`, `'completed'`, `'done'`).
     - Dự án cha chưa hoàn thành (`isProjectCompleted(project.status)` trả về `false`).
     - Thời hạn rơi vào khoảng: **Còn 1 đến 3 ngày tới** (`1 <= diffDays <= 3`), **Đến hạn hôm nay** (`diffDays === 0`), hoặc **Đã quá hạn** (`diffDays < 0`).
   - **Deadline mục tiêu dự án (`project.targetDate`)**:
     - Áp dụng cho dự án có ngày mục tiêu `targetDate` hợp lệ và trạng thái chưa hoàn thành (`isProjectCompleted(project.status)` trả về `false`).
     - Thời hạn rơi vào khoảng: Còn 1 đến 3 ngày, Đến hạn hôm nay hoặc Đã quá hạn.
3. **Phân quyền Đối tượng & Lọc Cảnh báo theo Tài khoản (Account-scoped)**:
   - **PM phụ trách dự án (`pmNames`)**:
     - Ưu tiên 1: `proj.roles.pm` được gán chính thức trong dự án.
     - Ưu tiên 2: `proj.leadName` (chỉ khi `roles.pm` chưa có hoặc nhân sự được chỉ định rõ thuộc PM).
     - Tuyệt đối không tự động gán người tạo dự án (`createdBy`) vào danh sách PM nếu dự án đã có PM phụ trách riêng.
   - **Nhân sự thuộc dự án (`allMemberNames`)**: Gồm PM, chuyên viên khai báo trong `roles.designer`, `roles.seo`, `roles.data`, `leadName` và nhân sự đang có công việc (`TaskItem`) trong dự án đó.
   - **Quy tắc lọc theo tài khoản (Account Scoping)**: Khối cảnh báo lọc trực tiếp theo tài khoản đang đăng nhập/làm việc (`effectiveMember`). Chỉ hiển thị các mốc thuộc dự án mà nhân sự đó trực tiếp phụ trách hoặc tham gia, ngăn ngừa hiển thị tràn lan các dự án không liên quan.
4. **Quy chuẩn Giao diện Khối Cảnh báo (`ProjectDeadlineAlertBanner`)**:
   - Tích hợp tại trang **Công việc (`/tasks`)** và trang **Dự án (`/projects`)**.
   - **Tiêu đề súc tích theo `EDITOR.md`**: `Cảnh báo tiến độ: {count} mốc dự án` kèm các chip đếm ngắn gọn `{x} quá hạn`, `{y} hôm nay`, `{z} sắp đến hạn`. Không dùng phụ đề rườm rà.
   - **Bố cục 2 tầng phẳng chuẩn `TaskItemRow` (Zero Layout Distortion)**:
     - **Tầng 1 (Hàng trên)**:
       - *Bên trái*: Badge tình trạng (🚨 Quá hạn X ngày / ⏰ Đến hạn hôm nay / ⚠️ Còn X ngày) + Tiêu đề mốc ngắn gọn (cắt bỏ tiền tố thừa "Giai đoạn:") + Mã dự án `[CODE]`.
       - *Bên phải (`shrink-0`)*: Cụm nút tác vụ cố định gồm **"Xem việc"** (lọc công việc dự án) và **"Chi tiết"** (mở drawer dự án). Tuyệt đối không để nút bị tràn hàng hay thụt lề sai lệch.
     - **Tầng 2 (Hàng dưới - Metadata thụt lề `pl-8` thẳng hàng với tiêu đề)**:
       - Dải thông tin dàn ngang phân tách bằng dấu chấm `•`: Tên dự án (icon `Folder`) • Phân loại mốc (`Giai đoạn` / `Deadline dự án`) • Hạn chót (dùng `formatTaskDueDisplay`: Hôm nay, Hôm qua, Ngày mai hoặc ngày chuẩn) • PM phụ trách.
   - **Tự động ẩn**: Khối cảnh báo tự động ẩn hoàn toàn khi không có mốc nào đến hạn trong phạm vi theo dõi.
5. **Kênh Thông báo Hệ thống (Notification Drawer & Web Push)**:
   - Tự động quét khi mở ứng dụng và định kỳ mỗi 10 phút.
   - Gửi thông báo đến đúng các nhân sự thuộc dự án với loại `phase_due_soon` hoặc `project_due_soon`.
   - **Chống spam**: Mỗi mốc hạn chót chỉ gửi tối đa 1 thông báo/ngày cho cùng 1 nhân sự. Bấm vào thông báo sẽ mở ngay drawer chi tiết của dự án.

---

### 4.17. Quy chuẩn Tự động Refresh Hệ thống sau mỗi 3 Giờ (Auto-Refresh System Specification)
1. **Mục đích Nghiệp vụ & Chu kỳ Hoạt động**:
   - Duy trì tính toàn vẹn và cập nhật dữ liệu liên tục cho các máy trạm làm việc bật tab liên tục trong ngày.
   - Chu kỳ tự động: **Định kỳ 3 giờ một lần** (`3 * 60 * 60 * 1000` ms).
2. **Quy tắc Thực thi & Cơ chế Kép (Dual-Mechanism)**:
   - **Tầng Dịch vụ Hệ thống (`AutoCacheService`)**:
     - Định kỳ quét mỗi 5 phút và kiểm tra ngay khi mở ứng dụng, khi chuyển tab từ ẩn sang hiện (`visibilitychange`) hoặc khi thiết bị kết nối mạng trở lại (`online`).
     - Tự động dọn dẹp CacheStorage trình duyệt, các key cache cũ deprecated và kiểm tra bản build mới nhất từ server.
     - Nếu tab đang chạy ngầm (`document.visibilityState === 'hidden'`), tự động làm mới trang ngay để sẵn sàng phiên bản mới khi người dùng kích hoạt tab.
     - Phát sự kiện `vne_trigger_auto_refresh` đến toàn hệ thống.
   - **Tầng Trải nghiệm Ứng dụng (`App.tsx`)**:
     - Đồng bộ lại toàn bộ dữ liệu mới nhất từ Supabase (Công việc, Dự án, Nhân sự, Thông báo, Lịch làm việc, Task định kỳ).
     - **Cơ chế bảo vệ tác nghiệp (Zero Work Disruption)**: Không thực hiện reload toàn trang nếu người dùng đang mở ngăn chỉnh sửa (`isDrawerOpen`, `isProjectDrawerOpen`, `isAddMemberOpen`, `isCreateProjectDrawer`) hoặc đang có ô nhập liệu được kích hoạt (`activeElement` là input/textarea). Trong trường hợp này, hệ thống ưu tiên cập nhật dữ liệu ngầm và hoãn việc tải lại trang cho đến khi người dùng đóng tác vụ.
     - Nếu người dùng đang ở trạng thái rảnh rỗi (idle), hệ thống tự động tải lại trang sạch (`window.location.reload()`), giữ nguyên đường dẫn Friendly URL, phiên làm việc và bộ lọc đã chọn.
3. **Thao tác Thủ công (Manual Override)**:
   - Trong màn hình **Thiết lập (`SettingsManager`)**: Cung cấp nút bấm 1-click **`Dọn cache và làm mới`** để người dùng chủ động xóa cache và tải lại trang ngay lập tức bất cứ lúc nào.

---

### 4.18. Quy chuẩn Thao tác Nhanh & Trải nghiệm Mobile (Quick Actions & Mobile UX Specification)
Mục tiêu: hoàn thành tác vụ hằng ngày với ít chạm nhất trên cả Mobile và Desktop.

1. **Thêm việc bằng cú pháp gõ nhanh (`utils/quickAddParser.ts`, `components/smart/SmartTitleInput.tsx`)** — dùng chung cho `QuickAddBar` (desktop) và `MobileQuickAddDrawer`:
   - `@tên` giao việc (username, tên gọi, họ+tên không dấu; trùng tên gọi như "Trung" thì không tự chọn, bắt chọn từ gợi ý).
   - `#mã` hoặc `#tên dự án` gán dự án (VD: `#WMS`, `#ykien`).
   - Hạn ở cuối câu: `hôm nay`, `mai`, `ngày kia`, `thứ 2`…`thứ 7`, `t2`…`t7`, `cn`, `tuần sau`; bất kỳ đâu: `dd/mm` hoặc `dd/mm/yyyy`. Chữ "Mai" viết hoa không bị hiểu là ngày (tên người).
   - `!` đánh dấu Khẩn cấp.
   - `~2h` ước lượng thời gian (`~30p`, `~1,5h`, `~1d`).
   - Gõ `@`/`#` bung danh sách gợi ý (↑↓ chọn, Enter/Tab chèn, Esc đóng). Mỗi token nhận diện hiện thành chip có nút ✕ để bỏ nhận diện (giữ nguyên chữ trong tiêu đề).
   - Ưu tiên giá trị: token trong tiêu đề > ô chọn; nếu người dùng tự đổi ô chọn thì ô chọn thắng.
   - Desktop: sau khi thêm, ô nhập giữ nguyên dự án/người phụ trách và focus lại để thêm việc liên tiếp. Mobile: phím Enter trên bàn phím = thêm và nhập tiếp; nút lớn = thêm và đóng.
2. **Cảnh báo tiêu đề chung chung (`utils/titleQuality.ts`)**:
   - Cảnh báo khi tiêu đề ≤ 2 từ, hoặc mở đầu bằng động từ mơ hồ (Tối ưu, Nâng cấp, Cải thiện, Xử lý, Fix, Review, Họp, Cập nhật, Kiểm tra…) mà phần còn lại thiếu đối tượng cụ thể (< 2 từ không chung chung).
   - Khi tạo việc: lần đầu chặn và hiện gợi ý "làm gì + cho cái gì + kết quả"; nhấn Enter lần nữa hoặc "Vẫn tạo" để giữ nguyên. Trong `TaskDetailDrawer`: chỉ hiện cảnh báo, không chặn lưu.
3. **Thanh lọc nhanh 1 chạm (`components/tasks/TaskViewBar.tsx`)** đặt ngay trên danh sách: `Tất cả · Quá hạn · Hôm nay · 3 ngày tới · Bị nghẽn` kèm bộ đếm theo phạm vi đang xem; chip rỗng tự ẩn. Bấm lại chip đang chọn để về "Tất cả".
4. **Cách nhóm danh sách** (ghi nhớ trong `localStorage` khoá `wms_task_group_mode`):
   - `Theo hạn`: Quá hạn → Hôm nay → Ngày mai → 7 ngày tới → Sau đó → Chưa có hạn. Mặc định cho Executive.
   - `Theo dự án`: mặc định cho Manager/Admin. Nhóm có việc gấp nhất lên trước.
   - Trong mọi nhóm, việc sắp theo độ gấp: hạn sớm nhất → Khẩn cấp → Bị nghẽn > Đang làm > Chưa làm (`utils/taskViewUtils.ts`).
   - Khối "Đã hoàn thành" thu gọn mặc định, mở ra hiện 15 việc gần nhất kèm "Xem thêm".
5. **Hàng công việc (`TaskItemRow`)**:
   - Bấm vào hạn mở menu đổi hạn nhanh: Hôm nay / Ngày mai / Thứ 2 tới / Chọn ngày (desktop: popover; mobile: sheet đáy).
   - Vùng chạm checkbox 36px; viền checkbox đỏ cho việc Khẩn cấp.
   - Desktop: nút Xoá chỉ hiện khi rê chuột. Mobile: bỏ nút Xoá khỏi hàng (xoá trong drawer chi tiết).
   - Mobile: hàng thông tin phẳng theo thứ tự trạng thái → hạn → mức độ → người (ẩn khi là việc của mình) → dự án → link; bỏ năm hiện tại khỏi ngày.
   - Mobile vuốt phải = Hoàn thành (vẫn bắt nhập link kết quả nếu thiếu), vuốt trái = Dời sang mai.
6. **Hoàn tác (`components/UndoToast.tsx`)**: sau đổi hạn, đổi trạng thái, hoàn thành từ hàng việc, hiện thông báo 5 giây kèm nút "Hoàn tác". Nội dung theo EDITOR.md, kết quả lên đầu: `Dời sang Ngày mai: <tiêu đề>`.
7. **Bảng lệnh & tìm kiếm (`components/CommandPalette.tsx`)**: mở bằng `⌘K`/`Ctrl+K`, phím `/` hoặc nút tìm kiếm trên Header. Tìm không dấu theo việc, dự án, nhân sự; lệnh nhanh: Thêm việc, Việc hôm nay, Quá hạn, Việc của tôi, Toàn bộ phận, đổi cách nhóm, đi tới Dự án/Báo cáo, Thông báo. Mobile hiển thị toàn màn hình.
8. **Phím tắt**: `N` thêm việc, `⌘K`/`/` mở bảng lệnh, `Esc` đóng. Không kích hoạt khi đang gõ trong ô nhập hoặc đang mở drawer.
9. **Điều hướng Mobile (`components/MobileTabBar.tsx`)**: thanh đáy `Việc · Dự án · [+] · Báo cáo · Thêm` (Thêm mở Sidebar đầy đủ), huy hiệu đỏ trên tab Việc = số việc quá hạn, tôn trọng `safe-area-inset-bottom`. Header mobile bỏ nút menu, thêm nút tìm kiếm. `DailyCompletionAlert` thu gọn mặc định trên mobile (nhớ theo ngày).
10. **Trang Dự án trên Mobile**: thẻ dự án dạng tóm tắt (tên, trạng thái, tiến độ giai đoạn, mốc kế tiếp); KPI, nhân sự, timeline, liên kết, ghi chú xem trong drawer "Chi tiết".
11. **Hiệu năng tải trang**: `ProjectsManager`, `MembersManager`, `TrashManager`, `SettingsManager`, `AdminReportView`, `ProjectDetailsDrawer` tải theo nhu cầu (`React.lazy`) và được tải trước khi trình duyệt rảnh (`requestIdleCallback`).

---

### 4.19. Phân tích Hiệu quả Team (Team Performance Analysis)
1. **Quyền truy cập**: Dành riêng tài khoản `tienngoc` (kiểm tra `username`/`email` qua `canViewTeamPerformance`, không mở theo role Admin được gán). Tài khoản khác không thấy mục Sidebar, không có lệnh trong Command Palette và bị đưa về `/tasks` nếu mở link trực tiếp.
2. **Đường dẫn**: `/hieu-qua` (alias `/performance`). Mục Sidebar `Hiệu quả team` nằm ngay sau `Báo cáo`.
3. **Kỳ phân tích**: `Theo tuần` (Thứ Hai – Chủ Nhật) hoặc `Theo tháng`, chuyển kỳ trước/sau, so sánh tỷ lệ đúng hạn với kỳ trước. Task thuộc kỳ là task có `dueDate` trong kỳ.
4. **Không dùng API AI**: Toàn bộ xử lý chạy trên trình duyệt (`src/utils/teamPerformance.ts`) từ dữ liệu đã tải (tasks, logs, projects, nghỉ phép, ngày lễ):
   - *Đúng hạn*: theo `getTaskCompletionDate` (cho phép đóng bù/điều chỉnh thời điểm hoàn thành).
   - *Ngày công*: mỗi ngày làm việc (`workingTimeService.getWorkingDayWeight`, đã trừ lễ, nghỉ phép) chia đều cho các task đang mở trong ngày (từ "Đang làm" đến lần bấm "Hoàn thành" đầu tiên).
   - *Dòng việc*: gom theo dự án; task ở Others/folder gom theo tiền tố tiêu đề (`X | ...`, `X: ...`) hoặc folder con.
   - *Tín hiệu nội dung*: từ khoá tiêu đề (đầu ra, làm lại, điều phối/kiểm thử, báo cáo định kỳ, việc nhỏ) và chất lượng tiêu đề (`checkTitleQuality`).
   - *Đánh giá*: cộng điểm (dự án chiến lược, có KPI, ≥30% task có đầu ra) và trừ điểm (chưa có dự án mà tốn ≥3 ngày, làm lại ≥40%, trễ ≥40%, điều phối ≥50%, báo cáo định kỳ, việc nhỏ chiếm trọn ngày, dự án quá hạn). Điểm ≥1: `Đáng`; ≤−2: `Không đáng`; còn lại: `Xem lại`. Mỗi đánh giá hiển thị kèm lý do.
5. **Giao diện** (`TeamPerformanceView`): 4 số liệu chính, thanh phân bổ công theo đánh giá, 2 lớp xem `Theo thành viên` / `Theo dự án` (mở rộng xem lý do và danh sách task, bấm task mở `TaskDetailDrawer`), mục `Việc nên xử lý` (ước tính ngày công lấy lại) và mục `Cách tính`.
6. **Lưu trữ**: Không phát sinh bảng mới trên Supabase.

---

### 4.20. Connector Claude (MCP Server)
Claude thêm, cập nhật, xem công việc thẳng trong WMS qua máy chủ MCP chạy dạng Vercel Function. Hướng dẫn triển khai và sử dụng: [docs/CLAUDE_CONNECTOR.md](docs/CLAUDE_CONNECTOR.md).

1. **Kiến trúc**: `api/mcp.ts` (điểm vào `POST /api/mcp`, Streamable HTTP không trạng thái) và `api/_wms/` (`auth.ts` xác thực token, `store.ts` truy cập Supabase, `domain.ts` tra cứu nhân sự/dự án và ngày giờ Việt Nam, `tools.ts` khai báo công cụ). `vercel.json` loại `/api/` khỏi rewrite SPA.
2. **12 công cụ**: `list_tasks`, `get_task`, `add_task`, `add_tasks` (tối đa 50 việc), `update_task`, `delete_task` (chỉ xoá mềm vào Thùng rác), `add_comment`, `daily_brief`, `member_summary`, `workload_today`, `list_projects`, `list_members`.
3. **Bảo mật (repo public)**:
   - Biến môi trường Vercel: `WMS_MCP_TOKENS` (`username:token`, cách nhau dấu phẩy, token ≥ 32 ký tự, sinh bằng `npm run mcp:token`) và `SUPABASE_SERVICE_ROLE_KEY`. Tuyệt đối không đưa hai giá trị này vào repo.
   - Token truyền qua `Authorization: Bearer` hoặc `?token=`. Mỗi nhân sự một token; token xác định tác giả thao tác và quyền sửa.
4. **Quy tắc nghiệp vụ dùng chung với app** (import từ `src/utils`, không viết bản sao): RBAC mục 4.9 (`canEditTask`), nhật ký công việc (`createCreationLog`, `recordTaskChanges`), kiểm tra URL (`isValidUrl`), cảnh báo tiêu đề chung chung (`checkTitleQuality`), thư mục dự án (`folderUtils`). Hoàn thành bắt buộc link kết quả hợp lệ; Bị nghẽn bắt buộc lý do; ghi chú nhật ký có đuôi `(qua Claude)`; giao việc cho người khác sinh thông báo `task_assigned`; chống trùng theo tiêu đề + người phụ trách, tiêu đề gần giống việc đang mở thì dừng lại hỏi (`isSimilarTitle`); quyền xoá theo `canDeleteTask`; `workload_today` giới hạn Executive chỉ xem của mình.
5. **Cơ sở dữ liệu**: schema bổ sung ở mục 4.21. Đọc `members`, `projects`, `project_phases`, `folders`, `tasks`, `task_logs`, `member_leaves`; ghi `tasks`, `task_logs`, `notifications`, `trash`. `update_task` chỉ ghi các cột thực sự đổi. Cột tuỳ chọn chưa có trên cơ sở dữ liệu (`completed_at`, `estimate_minutes`) được bỏ qua khi ghi.
6. **Ràng buộc kỹ thuật**: Vercel chạy function bằng Node ESM. Import tương đối trong `api/` và trong các file `src/utils` mà `api/` dùng bắt buộc có đuôi `.js`.
7. **Kiểm thử**: `npm run test:mcp` (dữ liệu trong bộ nhớ, không chạm Supabase). Bắt buộc chạy đạt trước khi commit thay đổi trong `api/` hoặc các file `src/utils` dùng chung.

---

### 4.21. Ước lượng thời gian & Gợi ý việc tiếp theo (Estimate & Next-Task Suggestions)
1. **Ước lượng thời gian (`estimateMinutes`, `src/utils/estimate.ts`)**:
   - 6 mức: 30 phút, 1 giờ, 2 giờ, Nửa ngày (240), 1 ngày (480), Hơn 1 ngày (960). Gõ nhanh `~2h` trong tiêu đề.
   - Bắt buộc khi tự đăng ký việc trên `QuickAddBar` và `MobileQuickAddDrawer` (`ESTIMATE_REQUIRED`). Giao việc cho người khác: không bắt buộc, người nhận bổ sung trong `TaskDetailDrawer`.
   - Hiển thị `~2h` trên hàng công việc chưa hoàn thành. Thay đổi ước lượng ghi vào nhật ký công việc (trường `Ước lượng`).
   - Tải ngày: tổng ước lượng việc đến hạn so với 8 giờ; dưới 6 giờ là tải nhẹ (`workload_today` của connector).
2. **Gợi ý việc tiếp theo (`api/suggest.ts`, `components/NextTaskSuggestions.tsx`)**:
   - Sau khi thêm hoặc đóng việc, app gọi `POST /api/suggest`. Máy chủ gom mốc dự án, checklist còn dở, thành viên, việc đang mở (`api/_wms/next.ts`), gọi Claude Haiku (`claude-haiku-5-5`), lọc gợi ý trùng, mơ hồ, sai người (`api/_wms/suggest.ts`).
   - Tối đa 3 gợi ý. Chỉ đề xuất: người dùng bấm "Thêm" mới tạo việc; việc mới kế thừa dự án, giai đoạn của việc gốc.
   - Khoá `ANTHROPIC_API_KEY` chỉ nằm ở biến môi trường Vercel. Giới hạn 30 lượt mỗi người mỗi ngày, 300 lượt toàn hệ thống.
   - Tiết kiệm token: chỉ gọi cho việc gắn dự án thật (không gọi với Others, việc trong thư mục, việc lặp lại); dự án không có mốc, thành viên, checklist thì không gọi; chờ 6 giây sau khi thêm, 2,5 giây sau khi đóng, thao tác liên tiếp chỉ tính việc cuối; hết lượt hoặc người dùng bấm "Tắt hôm nay" thì ngừng gọi; tắt suy luận mở rộng, trần đầu ra 700 token.
   - Thiếu khoá, thiếu bảng hoặc API lỗi: không hiện gợi ý, không ảnh hưởng thao tác khác.
3. **Cơ sở dữ liệu** (`docs/sql/2026-11-claude-assist.sql`):
   ```sql
   ALTER TABLE public.tasks ADD COLUMN IF NOT EXISTS estimate_minutes INTEGER
     CHECK (estimate_minutes IS NULL OR (estimate_minutes BETWEEN 5 AND 4800));
   ALTER TABLE public.tasks ALTER COLUMN due_date DROP NOT NULL;
   CREATE TABLE IF NOT EXISTS public.ai_suggestion_log (
     id TEXT PRIMARY KEY,
     username TEXT NOT NULL,
     trigger TEXT NOT NULL,                 -- 'created' | 'completed'
     task_id TEXT,
     task_title TEXT,
     suggestions JSONB NOT NULL DEFAULT '[]'::jsonb,
     accepted_titles JSONB NOT NULL DEFAULT '[]'::jsonb,
     model TEXT,
     input_tokens INTEGER,
     output_tokens INTEGER,
     created_at TIMESTAMPTZ NOT NULL DEFAULT now()
   );
   ALTER TABLE public.ai_suggestion_log ENABLE ROW LEVEL SECURITY; -- không tạo policy: chỉ service key truy cập
   ```

---

### 4.22. Tải & Lưu công việc (Task Loading & Save Queue)
1. **Tải đủ công việc (`wmsDataService.fetchTaskRows`)**: Supabase giới hạn số dòng mỗi lượt (Max rows). Tải theo trang 1.000 dòng, lật trang theo `id`, tới khi đủ tổng số. Không tải bảng `tasks` bằng một lượt duy nhất.
2. **Lưu qua hàng đợi (`src/services/taskSaveQueue.ts`)**: mọi thao tác tạo, sửa, đổi trạng thái công việc đi qua `commitTaskChange` hoặc `taskQueue.enqueue`, không gọi thẳng `wmsDataService.saveTask`.
   - Mỗi việc chỉ có một lượt ghi tại một thời điểm. Ghi hỏng thì thử lại sau 1 giây và 3 giây.
   - Dữ liệu tải lại (Realtime, chu kỳ 3 giờ) không ghi đè thay đổi chưa lưu xong.
   - Hết lượt thử: hiện `SaveErrorToast` kèm nút `Thử lại`, giữ tới khi lưu xong. Có mạng trở lại thì tự thử lại. Đóng tab khi chưa lưu xong thì trình duyệt cảnh báo.
   - Xoá hỏng: việc hiện lại kèm thông báo `Chưa xoá được`.
3. **Cơ sở dữ liệu** (`docs/sql/2026-12-tasks-completed-at.sql`):
   ```sql
   ALTER TABLE public.tasks ADD COLUMN IF NOT EXISTS completed_at TIMESTAMPTZ;
   ```

---

## 📌 Quy định Cập nhật & Duy trì (Maintenance Rules)
1. Bất kỳ khi nào có sự bổ sung hoặc thay đổi nhân sự thuộc Ban Sản phẩm - Công nghệ hoặc Ban Biên tập, cập nhật trực tiếp bảng tại **Nhóm 3**.
2. Khi phát sinh dự án mới hoặc thay đổi người phụ trách, cập nhật tại bảng danh mục tại **Nhóm 2**.
3. Mọi tính năng mới hoặc điều chỉnh luồng UI/UX phải được cập nhật mô tả chi tiết tại **Nhóm 4** để làm chuẩn tham chiếu kỹ thuật thống nhất.
4. Mọi chuyển động hoặc hoạt họa mới phát triển trong hệ thống phải tuân thủ nghiêm ngặt theo quy chuẩn Framer Motion tại **Mục 4.8**.
5. Mọi quy tắc phân quyền người dùng và kiểm soát hành vi trên thực thể phải tuân thủ nghiêm ngặt theo **Mục 4.9** và **Mục 4.10**.
6. **Chuẩn hóa Biên tập Ngôn ngữ (EDITOR.md Compliance)**: Mọi trang, giao diện, bảng biểu hoặc tính năng mới thêm vào hệ thống **bắt buộc phải tuân thủ nghiêm ngặt phong cách biên tập từ `EDITOR.md`**: súc tích, trực diện, không dùng từ đệm rườm rà ("tiêu chuẩn", "danh mục các", "công cụ tra cứu"...), đặt danh từ/động từ trọng tâm lên đầu.
7. **Ghi chú Cơ sở dữ liệu (Database Schemas)**: Khi phát triển tính năng mới có nhu cầu lưu trữ dữ liệu mới, bắt buộc phải ghi chú rõ ràng kèm cấu trúc bảng SQL (schema DDL, khóa chính, khóa ngoại, kiểu dữ liệu chuẩn) trong tài liệu kỹ thuật và giao diện quản trị.
8. **Quy trình Triển khai Mã nguồn (Deployment & Git Rules)**: Tuyệt đối không tự ý chạy lệnh push Git (`git push`) hay tự động kích hoạt triển khai production (Vercel). Sau mỗi lần hoàn thiện task, luôn cung cấp đầy đủ danh sách câu lệnh Git chuẩn xác để người dùng tự chủ động kiểm tra và đẩy code lên repository khi có nhu cầu.
9. **Giao diện theo VnExpress Design System (VDS)**: mọi giao diện làm theo khối VDS cuối file và mục "VDS trong dự án này". Mã hex xuất hiện ở các mục cũ phía trên (vd `#963861`, `#fffbfd`, `#e0e0e0`) là mô tả lịch sử; khi code luôn dùng token tương ứng ở bảng ánh xạ dưới đây.

---

## VDS trong dự án này

**Phiên bản & bộ file**: VDS **0.5.0**, bản phát hành (production) tự host trong `public/vds/0.5.0/` (font, token, CSS component, khối hướng dẫn agent). Không gọi file từ trang tài liệu VDS.
- `index.html` nạp `fonts/vds-fonts.css` → `tokens/vds.css` → `components/vds-components.css`. Không dùng Google Fonts.
- Font Breakers Slab (bản quyền VnExpress, chỉ cho Góc nhìn) **không** đưa vào repo (repo công khai).
- Icon: sprite `public/vds/0.5.0/icons/sprite.svg`, dựng bằng `node scripts/build-vds-icon-sprite.mjs <thư mục icons của bộ phát hành>`; chỉ chứa icon khai báo trong `src/components/vds/icon-map.json`.
- Logo themeable: `src/components/vds/logos/` (nhúng inline để đổi màu theo theme).

**Server dựng thẻ**: không có. WMS là SPA React (Vite), VDS không phát hành gói React, nên dùng HTML/class `vds-*` theo tab HTML của tài liệu (ngoại lệ "dự án React" của VDS), gói trong component React tại `src/components/vds/`:
| Component VDS | React | Dùng ở |
|---|---|---|
| Button | `VdsButton` (`variant`, `size`, `iconLeft`, `iconRight`, `icon`, `circle`, `selected`, `fullWidth`) | CTA Sidebar, footer `TaskDetailDrawer`/`ProjectDetailsDrawer`, `MobileQuickAddDrawer`, empty state |
| Selection Item Chip | `VdsChip` (`selected`, `size`, `icon`, `mode="radio"`) | Lọc nhanh `TaskViewBar` |
| Tabs | `VdsTabs` | `GroupModeTabs` (Theo hạn / Theo dự án) |
| Alert Toast | `VdsAlertToast` (`context`, `title`, `action`, `onDismiss`) | `UndoToast` |
| Icon | `VdsIcon`, cùng các export trùng tên lucide cũ (`X`, `Plus`…) trong `src/components/vds/icons.tsx` | Toàn hệ thống (đã bỏ `lucide-react`) |
| Logo | `VdsLogo` | Sidebar |

**Token trong Tailwind** (`src/index.css`, khối `@theme inline`): dùng tên dưới đây, không viết `bg-[#...]`, `text-[#...]`.
| Vai trò | Class Tailwind | Token VDS |
|---|---|---|
| Chữ mặc định / phụ / chìm / chìm sâu | `text-ink` / `text-ink-lighter` / `text-subdued` / `text-subdued-lighter` | `text/regular` / `regular-lighter` / `subdued` / `subdued-lighter` |
| Chữ nhấn đỏ đô, mục đang chọn | `text-accent` | `text/accent/strong` |
| Chữ trạng thái | `text-negative` `text-warning` `text-positive` `text-info` `text-support` `text-link` | `text/{status}/regular`, `text/link/regular` |
| Chữ trên nền đặc | `text-on-color` | `text/on-color/regular` |
| Nền | `bg-surface` `bg-surface-100/200/300` | `surface/000…300` |
| Nền nhận diện "Việc của tôi" | `bg-surface-accent-faint` | `surface/special/B` |
| Nền mục đang chọn | `bg-surface-selected` + `text-accent` + `ring-line-accent-soft` | `surface/input/accent/selected` |
| Nền trạng thái | `bg-surface-negative/warning/positive/info/support/accent` | `surface/{status}` |
| Nền đặc (nút chính, badge) | `bg-accent-solid` (hover `bg-accent-solid-hover`), `bg-negative-solid`… | `component/button/surface/accent/rest`… |
| Đường kẻ giữa dòng / viền khung | `border-divider` / `border-line` | `component/divider/fill/subdued` / `border/subdued` |
| Viền nhấn (việc của tôi, chọn) | `border-line-accent` | `border/accent/strong` |
| Bo góc | `rounded-vds-sm/md/lg/xl` | `radii/sm` 2px, `md` 4px (input, toast, tab), `lg` 8px (button, popover, thẻ), `xl` 12px (chip) |
| Bóng đổ (chỉ lớp nổi) | `shadow-pop` (menu, popover, toast) / `shadow-sheet` (drawer, modal, sheet) | `elavation/B` / `elavation/A` |

**Giao diện sáng/tối**: mặc định Sáng; chọn Sáng / Tối / Tự động ở menu tài khoản (Header). Lưu `localStorage` khoá `wms_theme`, áp dụng bằng `data-theme="dark"` trên `<html>` (`src/utils/theme.ts`, script đầu `index.html`).

**Ngoại lệ đang giữ (chờ quyết định)**: định dạng ngày theo mục 1.4/1.5 của dự án (`Sun, 02 Aug 2026`, `Hôm nay`, `Ngày mai`) khác Content Rules VDS (`21/10/2026`). Giữ định dạng dự án cho tới khi Ban Sản phẩm quyết định đổi.

**Nợ còn lại**: phần lớn nút, ô nhập, select trong các modal/drawer cũ vẫn là `<button>`/`<input>` Tailwind dùng token (đúng màu, chưa phải component VDS). Khi sửa một màn hình, chuyển nút sang `VdsButton`, ô nhập sang HTML `vds-input-text-field`. Một số emoji trong nhãn cũ (🌐, ⭐, 📁) chưa thay bằng icon VDS.

<!-- VDS:START 0.5.0 -->
<!-- Khối hướng dẫn VnExpress Design System cho AI agent, bản 0.5.0. Không sửa tay trong khối: nâng VDS thì thay cả khối bằng agents/vds-agents.md của bộ phát hành mới (lệnh: node <thư mục VDS>/agents/install.mjs). Thông tin riêng của dự án ghi ngoài khối. -->

## VnExpress Design System (VDS) 0.5.0

Dự án này dùng VnExpress Design System (VDS) bản 0.5.0 cho mọi giao diện web: HTML, CSS, JS, template phía server. Làm đúng khối này; không dựa vào hiểu biết có sẵn về VDS hay về design system khác.

### Cách làm việc

- Việc giao diện nào cũng làm theo khối này, từ đầu tới cuối phiên.
- Không chắc thì đọc đúng trang tài liệu (bản Markdown, link ở mục Tra cứu); không đoán, không tự đặt tên token, thẻ, thuộc tính, tên icon.
- Bộ file VDS của dự án (thư mục bộ phát hành, server dựng thẻ ở đâu): xem mục "VDS trong dự án này" ngoài khối; chưa có thì hỏi người dùng rồi ghi vào mục đó.
- Bộ phát hành dự án đang dùng khác bản 0.5.0 của khối này (vd thư mục `vds-x.y.z` khác số): khối không khớp với bộ file. Chạy `agents/install.mjs` của chính bộ đó để thay khối (không chạy được thì báo người dùng) trước khi làm tiếp.
- Tài liệu luôn là bản mới nhất, có thể mới hơn 0.5.0: thẻ, thuộc tính, giá trị chỉ dùng loại có trong khối này.
- Prototype (trang để xem, demo, review nội bộ) được gọi thẳng file trên tài liệu (https://vnexpress-design-system.vne-designops.workers.dev/generated/…); production (người dùng thật truy cập) chỉ dùng bộ phát hành đặt trên server của dự án.

### Quy tắc bắt buộc

- Chỉ dùng token VDS: biến CSS (CSS variable) `--vds-*`, class chữ `.vds-text-*` (vd `.vds-text-article-title-primary-bold-md`), variable shadow `--vds-shadow-*`. Không gán cứng màu, cỡ chữ (font size), khoảng cách (spacing), bo góc (radius), bóng đổ (shadow).
- Chọn font theo vai trò, qua class chữ:
  - tiêu đề tin bài: Merriweather (`article/title/primary/*`);
  - chữ giao diện ngắn như nhãn, nút (button), menu, tiêu đề khối: Merriweather Sans (`microcopy/*`, `heading/*`);
  - văn bản đọc liền mạch (dài quá 2 dòng hoặc là câu): Arial (`article/paragraph/standard/*`), Android dùng Roboto;
  - số liệu: Roboto Mono (`numeric/*`);
  - Breakers Slab chỉ cho chuyên mục Góc nhìn: tiêu đề bài và heading (`article/title/goc-nhin/*`), không dùng cho chỗ khác.
- Nền `surface/000`, chữ mặc định `text/regular`. Màu nhấn đỏ đô (accent) dùng ít và có chủ đích, để dẫn mắt tới chỗ cần chú ý (vd heading khối tin, mục đang chọn (selected), button hành động chính); không dùng làm nền lớn hay để trang trí. Xanh dương dành cho link và tín hiệu của hệ thống: thông tin, vòng focus (focus ring).
- Link trong nội dung luôn gạch chân (nét 1px), màu `text/link/regular`. Button, menu, tiêu đề tin (cả khối tin là link) không gạch chân.
- Bố cục (layout) kiểu báo in: mỗi tin có padding bên trong nên các tin đặt sát nhau, phân tách bằng đường kẻ (divider) mảnh 1px (`component/divider/fill/*`). Không dùng card và shadow cho nội dung thường.
- Hỗ trợ light và dark: đặt `data-theme="dark"` trên thẻ `<html>`, token Color tự đổi; không viết màu riêng cho dark.
- Tương phản (contrast) theo WCAG 2.2 AA: chữ thường ≥ 4,5:1, chữ lớn ≥ 3:1, icon và viền (border) cần thấy ≥ 3:1. Đặt token chữ trên đúng nền đi kèm (bảng Contrast ở trang Color). `text/subdued`, `text/subdued-lighter` cố ý chìm, chỉ cho thông tin phụ (helper, placeholder, meta của tin) và thành phần bị vô hiệu hoá (disabled).
- Component có sẵn trong VDS thì bắt buộc dùng, không tự vẽ lại: [Alert Inline](https://vnexpress-design-system.vne-designops.workers.dev/components/alert-inline.md), [Alert Toast](https://vnexpress-design-system.vne-designops.workers.dev/components/alert-toast.md), [Button](https://vnexpress-design-system.vne-designops.workers.dev/components/button.md), [Button Inline](https://vnexpress-design-system.vne-designops.workers.dev/components/button-inline.md), [Button Touch](https://vnexpress-design-system.vne-designops.workers.dev/components/button-touch.md), [Input Code Field](https://vnexpress-design-system.vne-designops.workers.dev/components/input-code-field.md), [Input Text Field](https://vnexpress-design-system.vne-designops.workers.dev/components/input-text-field.md), [Selection Item Chip](https://vnexpress-design-system.vne-designops.workers.dev/components/selection-item-chip.md), [Tabs](https://vnexpress-design-system.vne-designops.workers.dev/components/tabs.md). Viết thẻ VDS theo bảng thuộc tính ở trang của component (vd `<vds-tabs>`, `<vds-input-text-field>`); tab, ô nhập mã, chip, nút đóng thông báo cần `vds-components.js` để có hành vi. Chỉ chép HTML (tab HTML của ví dụ) ở nơi không dựng được thẻ: dự án React, email, CMS chặn thẻ lạ. Component chưa có (News Item, Header, Footer…): tự dựng từ token và class chữ, đặt tên và thuộc tính theo component trong Figma (vd Button: Type, Size, State).
- Icon và logo chỉ lấy từ VDS, gọi theo tên (`<vds-icon name="…">`, `<vds-logo name="…">`); không dán SVG vào HTML, không dùng thẻ `<img>` (icon không đổi được màu, logo không đổi theo theme); riêng app icon (`AppIcon__*`, có ảnh nhúng, file nặng) dùng `<img>` trỏ tới file. Icon một màu xám, đen, trắng (`mono` trong manifest) nhận màu từ `color` (token `icon/fill/*`); icon nhiều màu, icon một màu có sắc giữ màu gốc.
- Câu chữ trung lập, ngắn gọn. Ngày, giờ, số, địa điểm viết theo các trang Content Rules (vd `21/10/2026`, `09:00`).

### Component: viết bằng thẻ VDS

Thẻ VDS gọi component theo tên như instance trong Figma. Server dựng thẻ thành HTML trước khi gửi trang (`server/vds-tags.php`, `server/vds-tags.mjs` trong bộ phát hành); server chưa dựng thì `vds-components.js` dựng trên trình duyệt.

- Không viết tay HTML, class `vds-*` của component: chỉ viết thẻ dưới đây. Luôn viết thẻ đóng, vd `</vds-button>`.
- Thuộc tính khác (`id`, `aria-label`, `data-*`…) gắn vào phần tử ngoài cùng (Input Text Field: vào ô nhập); `class` nối thêm vào class của component.
- Thuộc tính icon nhận tên icon bỏ cỡ, vd `icon-left="Share__Regular"`: component tự đặt đúng cỡ.
- Ví dụ, ý nghĩa từng thuộc tính: cột Chi tiết.

| Thẻ | Nội dung trong thẻ | Thuộc tính | Chi tiết |
| --- | --- | --- | --- |
| `<vds-alert-inline>` | Câu thông báo, một dòng | `context` = `info`, `info-alternative`, `positive`, `warning`, `negative` (mặc định `info`); `align` = `left`, `center`, `right` (mặc định `left`) | [alert-inline.md](https://vnexpress-design-system.vne-designops.workers.dev/components/alert-inline.md) |
| `<vds-alert-toast>` | Nội dung thông báo (Has message) | `context` = `info`, `positive`, `warning`, `negative` (mặc định `info`); `title` (Tiêu đề); `dismissible`; `dismiss-label` (`aria-label` của button đóng; mặc định `Đóng`); `action` (Nhãn button hành động); `action-below`; `action-href` (Có đường dẫn thì button hành động thành link) | [alert-toast.md](https://vnexpress-design-system.vne-designops.workers.dev/components/alert-toast.md) |
| `<vds-button>` | Nhãn (bỏ trống khi dùng icon) | `variant` = `uncontained`, `contained`, `contained-bordered`, `ghost`, `ghost-subdued`, `ghost-on-color`, `accent`, `accent-subdued`, `support`, `link-subtle`, `link`, `info-uncontained`, `info-contained`, `positive-uncontained`, `positive-contained`, `warning-uncontained`, `warning-contained`, `negative-uncontained`, `negative-contained` (mặc định `contained`); `size` = `sm`, `md`, `lg` (mặc định `md`); `icon-left` (tên icon bỏ cỡ); `icon-right` (tên icon bỏ cỡ); `icon` (tên icon bỏ cỡ); `circle`; `far`; `selected` = `a`, `b`; `disabled`; `full-width`; `href` (Có `href` thì dựng thẻ `a`); `type` (`type` của thẻ `button`; mặc định `button`) | [button.md](https://vnexpress-design-system.vne-designops.workers.dev/components/button.md) |
| `<vds-button-inline>` | Nhãn | `strong`; `icon-left` (tên icon bỏ cỡ); `icon-right` (tên icon bỏ cỡ); `disabled`; `type` (`type` của thẻ `button`; mặc định `button`) | [button-inline.md](https://vnexpress-design-system.vne-designops.workers.dev/components/button-inline.md) |
| `<vds-button-touch>` | Để trống (chỉ có icon) | `variant` = `touch`, `contained`, `on-color`, `on-image` (mặc định `touch`); `size` = `sm`, `md` (mặc định `md`); `icon` (tên icon bỏ cỡ); `selected`; `disabled`; `href` (Có `href` thì dựng thẻ `a`); `type` (`type` của thẻ `button`; mặc định `button`) | [button-touch.md](https://vnexpress-design-system.vne-designops.workers.dev/components/button-touch.md) |
| `<vds-input-code-field>` | Để trống | `length` (Số ô; mặc định `5`); `allow` = `numeric`, `alphanumeric` (mặc định `numeric`); `label` (Tên của nhóm ô cho trình đọc màn hình; mặc định `Mã xác thực`); `name` (Tên trường khi gửi form); `value` (Mã đã nhập (vd hiện lại khi báo lỗi)); `helper` (Dòng phụ); `error` (Thông báo lỗi); `disabled` | [input-code-field.md](https://vnexpress-design-system.vne-designops.workers.dev/components/input-code-field.md) |
| `<vds-input-text-field>` | Phần cuối ô (Has button), thường là vds-button-inline; để trống nếu không có | `size` = `sm`, `md`, `lg` (mặc định `md`); `label` (Nhãn); `label-hidden`; `icon` (tên icon bỏ cỡ); `helper` (Dòng phụ); `error` (Thông báo lỗi); `disabled`; `id` (`id` của ô nhập) | [input-text-field.md](https://vnexpress-design-system.vne-designops.workers.dev/components/input-text-field.md) |
| `<vds-selection-item-chip>` | Nhãn | `size` = `sm`, `md`, `lg` (mặc định `md`); `selected`; `icon` (tên icon bỏ cỡ); `role` = `radio`; `disabled`; `type` (`type` của thẻ `button`; mặc định `button`) | [selection-item-chip.md](https://vnexpress-design-system.vne-designops.workers.dev/components/selection-item-chip.md) |
| `<vds-tab>` | Nhãn tab | `selected`; `disabled`; `panel` (`id` của vùng nội dung tab điều khiển (`aria-controls`)) | [tabs.md](https://vnexpress-design-system.vne-designops.workers.dev/components/tabs.md) |
| `<vds-tabs>` | Các thẻ vds-tab | `width` = `hug`, `fixed` (mặc định `hug`) | [tabs.md](https://vnexpress-design-system.vne-designops.workers.dev/components/tabs.md) |

Icon đứng riêng: `<vds-icon name="Bookmark__Regular__24"></vds-icon>` (thêm `size` để đổi cỡ trong tên); logo: `<vds-logo name="Logo__VnExpress__Standard"></vds-logo>`. Tra tên icon: [danh sách icon](https://vnexpress-design-system.vne-designops.workers.dev/generated/icons/index.md); tên logo: trang [Logo](https://vnexpress-design-system.vne-designops.workers.dev/foundations/logo.md).

### Tra cứu (bản Markdown)

- Foundations: [VnExpress Identity](https://vnexpress-design-system.vne-designops.workers.dev/foundations/identity.md), [Color](https://vnexpress-design-system.vne-designops.workers.dev/foundations/color.md), [Typography](https://vnexpress-design-system.vne-designops.workers.dev/foundations/typography.md), [Spacing & Sizing](https://vnexpress-design-system.vne-designops.workers.dev/foundations/spacing.md), [Elevation](https://vnexpress-design-system.vne-designops.workers.dev/foundations/elevation.md), [Iconography](https://vnexpress-design-system.vne-designops.workers.dev/foundations/iconography.md), [Logo](https://vnexpress-design-system.vne-designops.workers.dev/foundations/logo.md), [Layout & Grid](https://vnexpress-design-system.vne-designops.workers.dev/foundations/layout.md)
- Design Tokens: [Overview](https://vnexpress-design-system.vne-designops.workers.dev/tokens/overview.md), [Usage](https://vnexpress-design-system.vne-designops.workers.dev/tokens/usage.md)
- Content Rules: [Date & Time](https://vnexpress-design-system.vne-designops.workers.dev/content/time.md), [Numbers](https://vnexpress-design-system.vne-designops.workers.dev/content/numbers.md), [Locations](https://vnexpress-design-system.vne-designops.workers.dev/content/locations.md), [Truncation](https://vnexpress-design-system.vne-designops.workers.dev/content/truncation.md)
- Toàn bộ tài liệu, tóm tắt: [llms.txt](https://vnexpress-design-system.vne-designops.workers.dev/llms.txt)

### Trước khi giao

Tự kiểm từng mục; mục nào chưa đạt thì sửa trước khi báo xong.

- Không có mã màu hex, cỡ chữ (font size) hay khoảng cách (spacing) gán cứng trong code.
  Mọi giá trị đi qua `var(--vds-*)`.
- Đã nhúng `vds-fonts.css`: tiêu đề tin hiện Merriweather, không phải font dự phòng.
- Tiêu đề tin dùng Merriweather; đoạn văn dài dùng Arial; nhãn, button, menu dùng Merriweather Sans.
- Giao diện đúng ở cả light và dark, không có chữ chìm mất hay nền lệch tông.
- Nội dung phân tách bằng đường kẻ (divider) mảnh, không có card đổ bóng (shadow).
- Button, input, tab, chip, alert viết bằng thẻ VDS (`<vds-button>`, `<vds-input-text-field>`…), không tự vẽ lại.
- Icon và logo gọi theo tên (`<vds-icon>`, `<vds-logo>`), không có SVG dán thẳng trong HTML.
- Ngày giờ viết dạng `21/10/2026`, `09:00`; không `21/10/26`, `9h`.
<!-- VDS:END -->
