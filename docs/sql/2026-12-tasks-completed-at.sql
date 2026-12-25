-- Thời điểm hoàn thành công việc. Thiếu cột này, app không lưu được giờ hoàn thành vào bảng tasks.
ALTER TABLE public.tasks ADD COLUMN IF NOT EXISTS completed_at TIMESTAMPTZ;
NOTIFY pgrst, 'reload schema';
