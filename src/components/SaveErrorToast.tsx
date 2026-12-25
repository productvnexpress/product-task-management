/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TaskItem } from '../types';
import { VdsAlertToast } from './vds';

interface SaveErrorToastProps {
  tasks: TaskItem[];
  onRetry: () => void;
}

/** Báo việc chưa lưu được sau khi đã tự thử lại. Giữ trên màn hình tới khi lưu xong. */
export const SaveErrorToast: React.FC<SaveErrorToastProps> = ({ tasks, onRetry }) => {
  if (tasks.length === 0) return null;
  return (
    <div className="fixed inset-x-0 top-4 z-[70] flex justify-center pointer-events-none px-4">
      <div className="pointer-events-auto w-full max-w-[520px] shadow-pop rounded-vds-md">
        <VdsAlertToast
          context="negative"
          role="alert"
          title={`Chưa lưu được ${tasks.length} việc, đừng đóng trang này`}
          action={{ label: 'Thử lại', onClick: onRetry }}
        >
          <span className="line-clamp-2">{tasks.map((t) => t.title).join('; ')}</span>
        </VdsAlertToast>
      </div>
    </div>
  );
};
