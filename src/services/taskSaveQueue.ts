/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TaskItem, TaskLogItem } from '../types';

/**
 * Hàng đợi lưu công việc (AGENTS.md mục 4.22).
 * - Mỗi việc chỉ có một lượt ghi chạy tại một thời điểm, lượt sau không bị lượt trước ghi đè.
 * - Ghi hỏng thì tự thử lại; hết lượt thì giữ nguyên thay đổi và báo ra ngoài.
 * - Khi app tải lại dữ liệu, thay đổi chưa ghi xong được giữ, không bị bản cũ thay thế.
 */

interface PendingTask {
  task: TaskItem;
  logs: TaskLogItem[];
  version: number;
  running: boolean;
  failed: boolean;
}

interface TaskSaveQueueOptions {
  save: (task: TaskItem, logs: TaskLogItem[]) => Promise<void>;
  onFailedChange: (failed: TaskItem[]) => void;
  retryDelaysMs?: number[];
}

const DEFAULT_RETRY_DELAYS_MS = [1000, 3000];
/** Bản vừa ghi xong vẫn được ưu tiên hơn kết quả của lượt tải bắt đầu trước lúc ghi xong */
const SAVED_MEMORY_MS = 30000;

export class TaskSaveQueue {
  private pending = new Map<string, PendingTask>();
  private saved = new Map<string, { task: TaskItem; at: number }>();
  private deleted = new Map<string, number>();

  constructor(private readonly options: TaskSaveQueueOptions) {}

  enqueue(task: TaskItem, log?: TaskLogItem): void {
    const entry = this.pending.get(task.id) ?? { task, logs: [], version: 0, running: false, failed: false };
    entry.task = task;
    entry.version += 1;
    if (log && !entry.logs.some((l) => l.id === log.id)) entry.logs.push(log);
    this.pending.set(task.id, entry);
    this.deleted.delete(task.id);
    if (!entry.running) void this.run(task.id, entry);
  }

  /** Việc đã xoá: bỏ lượt ghi còn chờ để không tạo lại việc */
  drop(taskId: string): void {
    this.pending.delete(taskId);
    this.saved.delete(taskId);
    this.deleted.set(taskId, Date.now());
    this.emitFailed();
  }

  /** Xoá hỏng: cho việc hiện lại */
  undrop(taskId: string): void {
    this.deleted.delete(taskId);
  }

  retryFailed(): void {
    for (const [id, entry] of this.pending) {
      if (entry.failed && !entry.running) void this.run(id, entry);
    }
  }

  hasUnsaved(): boolean {
    return this.pending.size > 0;
  }

  /** Ghép dữ liệu vừa tải (bắt đầu tải lúc `startedAt`) với các thay đổi chưa ghi xong */
  merge(fresh: TaskItem[], startedAt: number): TaskItem[] {
    const overlay = new Map<string, TaskItem>();
    for (const [id, s] of this.saved) {
      if (s.at >= startedAt) overlay.set(id, s.task);
      else if (Date.now() - s.at > SAVED_MEMORY_MS) this.saved.delete(id);
    }
    for (const [id, p] of this.pending) overlay.set(id, p.task);
    const removed = new Set<string>();
    for (const [id, at] of this.deleted) {
      if (at >= startedAt) removed.add(id);
      else if (Date.now() - at > SAVED_MEMORY_MS) this.deleted.delete(id);
    }
    if (overlay.size === 0 && removed.size === 0) return fresh;

    const merged = fresh.filter((t) => !removed.has(t.id)).map((t) => overlay.get(t.id) ?? t);
    const known = new Set(fresh.map((t) => t.id));
    for (const [id, task] of overlay) if (!known.has(id)) merged.unshift(task);
    return merged;
  }

  private async run(id: string, entry: PendingTask): Promise<void> {
    const delays = this.options.retryDelaysMs ?? DEFAULT_RETRY_DELAYS_MS;
    entry.running = true;
    if (entry.failed) {
      entry.failed = false;
      this.emitFailed();
    }
    let attempt = 0;
    while (this.pending.get(id) === entry) {
      const { version, task } = entry;
      const logs = [...entry.logs];
      try {
        await this.options.save(task, logs);
        entry.logs = entry.logs.filter((l) => !logs.includes(l));
        if (entry.version === version) {
          if (this.pending.get(id) === entry) {
            this.pending.delete(id);
            this.saved.set(id, { task, at: Date.now() });
          }
          break;
        }
        attempt = 0;
      } catch (error) {
        console.error(`[TaskSaveQueue] Ghi hỏng "${task.title}" (lần ${attempt + 1}):`, error);
        if (attempt >= delays.length) {
          entry.failed = true;
          break;
        }
        await new Promise((resolve) => setTimeout(resolve, delays[attempt]));
        attempt += 1;
      }
    }
    entry.running = false;
    if (entry.failed) this.emitFailed();
  }

  private emitFailed(): void {
    this.options.onFailedChange([...this.pending.values()].filter((e) => e.failed).map((e) => e.task));
  }
}
